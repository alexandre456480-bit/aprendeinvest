import {checks, competencies, formalSkills, interventions} from '../data/adaptive.js';
import {stages} from '../worlds.js';

const regions = new Set(stages.map(stage=>stage.id));
export const REQUIRED_LIMIT = 2;
export const statusLabels = {
 unseen:'Ainda não avaliado', learning:'Em aprendizado', difficulty:'Dificuldade identificada',
 review:'Em revisão', demonstrated:'Compreensão demonstrada', reinforce:'Necessita reforço'
};

export function cleanEvent(event) {
 if (!event) return null;
 const {type,id,value} = event;
 if (['start-lesson','complete-lesson','recap','teach-card'].includes(type) && regions.has(id)) return {type,id};
 if (type==='lesson-time' && regions.has(id) && Number.isFinite(event.elapsed) && Number.isFinite(event.visible)
  && event.visible>=0 && event.elapsed>=event.visible) return {type,id,elapsed:event.elapsed,visible:event.visible};
 if (type==='attempt' && Object.hasOwn(checks,id) && Number.isInteger(value) && value>=0 && value<checks[id].errors.length) return {type,id,value};
 if(type==='assessment-hint'&&Object.hasOwn(interventions,id))return {type,id};
 if (['teach','transfer'].includes(type) && Object.hasOwn(interventions,id)) {
  if (type==='teach') return {type,id,required:event.required===true};
  if (Number.isInteger(value) && value>=0 && value<interventions[id].options.length) return {type,id,value,afterAssessment:event.afterAssessment===true};
 }
 return null;
}

export function recordLearning(log,event) {
 const entry=cleanEvent(event);
 if (!entry) return log;
 if (entry.type==='lesson-time') {
  const previous=log.time?.[entry.id] || {elapsed:0,visible:0};
  return {...log,time:{...log.time,[entry.id]:{
   elapsed:previous.elapsed+entry.elapsed,visible:previous.visible+entry.visible
  }}};
 }
 const events=log.events || [];
 if (entry.type==='teach' && entry.required && events.filter(e=>e.type==='teach' && e.required).length>=REQUIRED_LIMIT) return log;
 if (entry.type==='transfer') {
  const last=events.findLast(e=>e.id===entry.id && ['teach','transfer'].includes(e.type));
  if (last?.type!=='teach') return log;
 }
 return {...log,events:[...events,entry]};
}

export function restoreLearning(raw) {
 let log={};
 for (const [id,time] of Object.entries(raw?.time || {})) log=recordLearning(log,{...time,id,type:'lesson-time'});
 const events=[],lastByLesson=new Map();
 let required=0;
 for (const rawEvent of (Array.isArray(raw?.events)?raw.events:[])) {
  const event=cleanEvent(rawEvent);
  if (!event || event.type==='lesson-time') continue;
  if (event.type==='teach') {
   if (event.required && required>=REQUIRED_LIMIT) continue;
   required+=Number(event.required);
   lastByLesson.set(event.id,'teach');
  }
  if (event.type==='transfer') {
   if (lastByLesson.get(event.id)!=='teach') continue;
   lastByLesson.set(event.id,'transfer');
  }
  events.push(event);
 }
 return {...log,events};
}

export function knowledge(log, formal=[]) {
 const skills=Object.fromEntries(Object.keys(competencies).map(id=>[id,{contexts:new Set(),status:'unseen',recovered:false,hypotheses:{}}]));
 for (const event of log.events || []) {
  if (event.type==='attempt') {
   const check=checks[event.id], error=check.errors[event.value];
   if (event.value===check.correct) for (const skill of check.skills) skills[skill].contexts.add(event.id);
   if (error) {
    const skill=skills[interventions[error].skill];
    skill.hypotheses[error]={status:'difficulty',count:(skill.hypotheses[error]?.count||0)+1};
   }
  } else if (event.type==='assessment-hint') {
   const skill=skills[interventions[event.id].skill];
   skill.hypotheses[event.id]={status:'reinforce',count:(skill.hypotheses[event.id]?.count||0)+1};
  } else if (event.type==='teach' || event.type==='transfer') {
   const lesson=interventions[event.id],skill=skills[lesson.skill],prior=skill.hypotheses[event.id];
   const correct=event.type==='transfer' && event.value===lesson.correct;
   skill.hypotheses[event.id]={status:event.type==='teach'?'review':correct?'resolved':'reinforce',count:prior?.count||0};
   if (correct) {
    skill.contexts.add('transfer:'+event.id);
    if (prior?.count) skill.recovered=true;
    if (event.afterAssessment) skill.recoveredAfterAssessment=true;
   }
  }
 }
 for (const result of formal) if (Object.hasOwn(formalSkills,result.concept)) {
  const skill=skills[formalSkills[result.concept]];
  if (result.before===true) skill.contexts.add('diagnostic:'+result.concept);
  if (result.after===true) skill.contexts.add('assessment:'+result.concept);
  if (result.after===false&&!skill.recoveredAfterAssessment) skill.assessmentNeedsReview=true;
 }
 for (const skill of Object.values(skills)) {
  const signals=Object.values(skill.hypotheses).map(h=>h.status);
  skill.status=signals.includes('review')?'review'
   :signals.includes('reinforce')||skill.assessmentNeedsReview?'reinforce'
   :signals.includes('difficulty')?'difficulty'
   :skill.contexts.size>=2?'demonstrated':skill.contexts.size?'learning':'unseen';
 }
 return skills;
}

export function nextIntervention(log,region) {
 const events=log.events || [];
 if (events.filter(e=>e.type==='teach'&&e.required).length>=REQUIRED_LIMIT) return null;
 const skills=knowledge(log);
 const candidates=events.filter(e=>e.type==='attempt'&&checks[e.id].region===region)
  .map(e=>checks[e.id].errors[e.value]).filter(Boolean);
 return [...new Set(candidates)].filter(id=>competencies[interventions[id].skill].region!=='frontiers')
  .find(id=>skills[interventions[id].skill].hypotheses[id]?.status==='difficulty'&&!events.some(e=>e.type==='teach'&&e.id===id)) || null;
}

export function lessonMetrics(log,id) {
 const events=log.events || [];
 const attempts=events.filter(e=>e.type==='attempt'&&checks[e.id].region===id);
 const transfers=events.filter(e=>e.type==='transfer'&&competencies[interventions[e.id].skill].region===id);
 const outcomes=knowledge(log);
 return {
  started:events.filter(e=>e.type==='start-lesson'&&e.id===id).length,
  completed:events.filter(e=>e.type==='complete-lesson'&&e.id===id).length,
  elapsed:log.time?.[id]?.elapsed||0,visible:log.time?.[id]?.visible||0,
  studied:events.filter(e=>e.type==='teach-card'&&e.id===id).length,
  consultations:events.filter(e=>e.type==='recap'&&e.id===id).length,
  attempts:attempts.length,
  transferCorrect:transfers.filter(e=>e.value===interventions[e.id].correct).length,
  transferTotal:transfers.length,
  persistent:Object.entries(outcomes).filter(([skill,s])=>competencies[skill].region===id&&s.status==='reinforce').length,
  firstCorrect:attempts.filter((e,i)=>attempts.findIndex(a=>a.id===e.id)===i&&e.value===checks[e.id].correct).length,
  firstTotal:new Set(attempts.map(e=>e.id)).size
 };
}
