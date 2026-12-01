import {schoolForms} from '../data/school.js';
import {checks,interventions,competencies} from '../data/adaptive.js';
import {cleanEvent,lessonMetrics,restoreLearning} from './adaptive.js';
import {stages} from '../worlds.js';

export const TEACHER_KEY='aprendeinvest-teacher-v1';
export const FILE_LIMIT=2*1024*1024;
const duration=v=>Number.isInteger(v)&&v>=0&&v<=86400*30;
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);

export function importSchool(data){
 if(!record(data)||data.schema!=='aprendeinvest-evidence-v3'||data.mode!=='school'||data.curriculum!=='lina-school-v1')
  throw new Error('Formato, modalidade ou versão incompatível com Lina Escolar v1.');
 if(data.consent!==true||data.completed!==true||typeof data.participant!=='string'||!/^P[0-9A-F]{6,32}$/.test(data.participant)||!duration(data.elapsedSeconds))
  throw new Error('Sessão incompleta, sem autorização ou com duração inválida.');
 const answers={};
 for(const phase of ['pre','post']){
  const items=data.answers?.[phase];
  if(!Array.isArray(items)||items.length!==schoolForms[phase].length)throw new Error('Avaliação incompleta.');
  answers[phase]=schoolForms[phase].map(q=>{
   const matches=items.filter(item=>item?.id===q.id);
   const answer=matches[0]?.answer;
   if(matches.length!==1||!Number.isInteger(answer)||answer<0||answer>=q.options.length)throw new Error('Resposta inválida ou repetida.');
   return {id:q.id,answer};
  });
 }
 if(!record(data.learning)||!Array.isArray(data.learning.events)||
 !data.learning.events.every(e=>e?.type!=='lesson-time'&&cleanEvent(e))||(data.learning.time!==undefined&&!record(data.learning.time)))
  throw new Error('Histórico de aprendizagem inválido.');
 for(const [id,t] of Object.entries(data.learning.time||{})){
  if(!cleanEvent({type:'lesson-time',id,elapsed:t?.elapsed,visible:t?.visible})||t.elapsed>86400*30*1000)
   throw new Error('Tempos por lição inválidos.');
 }
 const learning=restoreLearning(data.learning);
 if(learning.events?.length!==data.learning.events.length||
 stages.some(s=>!learning.events.some(e=>e.id===s.id&&e.type==='complete-lesson')))
  throw new Error('Histórico de aprendizagem incompleto ou incoerente.');
 return {schema:data.schema,mode:data.mode,curriculum:data.curriculum,participant:data.participant,consent:true,completed:true,elapsedSeconds:data.elapsedSeconds,answers,learning};
}

export function addSchool(sessions,data){
 const session=importSchool(data);
 if(sessions.some(saved=>saved.participant===session.participant))throw new Error('Sessão duplicada.');
 return [...sessions,session];
}

export function aggregateSchool(sessions){
 const n=sessions.length;
 if(!n)return null;
 const concepts=schoolForms.pre.map((q,i)=>{
  const count=phase=>sessions.filter(session=>session.answers[phase][i].answer===schoolForms[phase][i].correct).length;
  return {id:q.concept,pre:count('pre'),post:count('post')};
 });
 const pre=concepts.reduce((a,c)=>a+c.pre,0)/n,post=concepts.reduce((a,c)=>a+c.post,0)/n;
 const lessons=stages.map(s=>{
  const total={id:s.id,attempts:0,firstCorrect:0,firstTotal:0,visible:0,elapsed:0,consultations:0,started:0,completed:0,transferCorrect:0,transferTotal:0,persistent:0};
  for(const session of sessions){
   const m=lessonMetrics(session.learning,s.id);
   for(const key of Object.keys(total).filter(k=>k!=='id'))total[key]+=m[key];
  }
  return total;
 });
 const difficulties=new Map();
 const intervention={opened:0,required:0,correct:0,incorrect:0};
 for(const session of sessions){
  const hypotheses=new Set();
  for(const e of session.learning.events){
   if(e.type==='attempt'){
    const id=checks[e.id].errors[e.value];
    if(id)hypotheses.add(id);
   }else if(e.type==='assessment-hint'){
    hypotheses.add(e.id);
   }else if(e.type==='teach'){
    intervention.opened++;
    if(e.required)intervention.required++;
   }else if(e.type==='transfer'){
    intervention[e.value===interventions[e.id].correct?'correct':'incorrect']++;
   }
  }
  for(const id of hypotheses)difficulties.set(id,(difficulties.get(id)||0)+1);
 }
 const hypotheses=[...difficulties].map(([id,count])=>({id,count,...interventions[id],competency:competencies[interventions[id].skill]})).sort((a,b)=>b.count-a.count);
 const seconds=sessions.map(s=>s.elapsedSeconds);
 const bins=[{label:'Até 10 min',count:seconds.filter(t=>t<=600).length},
  {label:'Mais de 10 a 15 min',count:seconds.filter(t=>t>600&&t<=900).length},
  {label:'Mais de 15 min',count:seconds.filter(t=>t>900).length}];
 return {n,pre,post,delta:(post-pre)*20,concepts,lessons,hypotheses,intervention,meanTime:seconds.reduce((a,b)=>a+b,0)/n,bins};
}
