import {stages} from '../worlds.js';
import {rubric} from '../data/assessments.js';
import {isComplete} from './learning-engine.js';
import {curriculumFor, formsFor} from '../data/curriculum.js';
import {nextIntervention, recordLearning, restoreLearning} from './adaptive.js';
import {interventions,postErrors} from '../data/adaptive.js';
export const KEY='aprendeinvest-global-v5';
const keyFor=mode=>'aprendeinvest-'+curriculumFor(mode).version;
export const XP_PER_STAGE=20;
const blank=()=>({pre:{},post:{}});
export const initial=(mode)=>({version:5,mode:curriculumFor(mode).id,learning:{},coach:null,started:false,visited:[],diagnosticSeen:false,startedAt:null,finishedAt:null,participant:'',consent:false,answers:blank(),open:{pre:null,post:null},ratings:blank(),practice:{},timings:{},feedback:null,observation:'',adjustment:''});
const safeText=(v,max=1000)=>typeof v==='string'?v.slice(0,max):'';
const safeAttempts=xs=>Array.isArray(xs)?xs.filter(a=>a&&Number.isInteger(a.step)&&a.step>=0&&a.step<20&&['question','risk','sort'].includes(a.type)&&Number.isInteger(a.value)&&a.value>=0&&a.value<4&&typeof a.correct==='boolean').slice(0,250).map(a=>({step:a.step,type:a.type,value:a.value,correct:a.correct})):[];
const validTime=v=>Number.isFinite(v)&&v>=0?v:null;
const validCode=v=>typeof v==='string'&&/^P(?:[0-9A-F]{6}|[0-9A-F]{16})$/.test(v);
const routes=new Set(['coach','diagnostic','assessment','teachback-pre','teachback-post',...stages.map(s=>'stage/'+s.id),'journey','lab','wallet','progress','glossary','result']);
export function sanitize(raw,mode=raw?.mode){
 const s=initial(mode);if(!raw||typeof raw!=='object'||raw.version!==5||raw.mode!==s.mode)return s;
 s.startedAt=validTime(raw.startedAt);s.started=raw.started===true&&s.startedAt!==null;s.consent=raw.consent===true;s.participant=validCode(raw.participant)?raw.participant:'';
 if(!s.started||!s.participant)return initial(mode);
 for(const phase of ['pre','post']){
  for(const q of formsFor(s)[phase]){const v=raw.answers?.[phase]?.[q.id];if(Number.isInteger(v)&&v>=0&&v<q.options.length)s.answers[phase][q.id]=v;}
  if(typeof raw.open?.[phase]==='string')s.open[phase]=s.mode==='school'?'Etapa concluída':safeText(raw.open[phase]);
  for(const r of rubric)if(typeof raw.ratings?.[phase]?.[r.id]==='boolean')s.ratings[phase][r.id]=raw.ratings[phase][r.id];
 }
 s.diagnosticSeen=isComplete(s,'pre')&&s.open.pre!==null;
 if(s.diagnosticSeen){for(const stage of stages){if(!Array.isArray(raw.visited)||!raw.visited.includes(stage.id))break;s.visited.push(stage.id);const p=raw.practice?.[stage.id];if(p&&Number.isInteger(p.mistakes)&&p.mistakes>=0)s.practice[stage.id]={mistakes:p.mistakes,attempts:safeAttempts(p.attempts)};}}
 if(s.visited.length!==stages.length){s.answers.post={};s.open.post=null;s.ratings.post={};}
 const end=validTime(raw.finishedAt);if(s.visited.length===stages.length&&isComplete(s,'post')&&s.open.post!==null&&end!==null&&end>=s.startedAt)s.finishedAt=end;
 for(const [key,v] of Object.entries(raw.timings||{}))if(routes.has(key)&&Number.isFinite(v)&&v>=0)s.timings[key]=v;
 s.learning=s.diagnosticSeen?restoreLearning(raw.learning):{};
 const coach=raw.coach;
 const latest=s.learning.events?.findLast(e=>e.id===coach?.id&&['teach','transfer'].includes(e.type));
 if(latest && Object.hasOwn(interventions,coach.id) && (latest.type==='transfer'?coach.step==='result':['explain','demo','check'].includes(coach.step)))s.coach={id:coach.id,required:coach.required===true,step:coach.step,answer:latest.type==='transfer'?latest.value:null};
 if(s.mode==='global'&&s.consent&&s.finishedAt){s.feedback=[1,2,3,4,5].includes(raw.feedback)?raw.feedback:null;s.observation=safeText(raw.observation);s.adjustment=safeText(raw.adjustment);}else{s.ratings=blank();}
 return s;
}
export function load(storage,mode='global'){try{return sanitize(JSON.parse(storage.getItem(keyFor(mode))||'null'),mode);}catch{return initial(mode);}}
export function persist(storage,state){try{storage.setItem(keyFor(state.mode),JSON.stringify(state));return true;}catch{return false;}}
export const nextStage=state=>stages.find(s=>!state.visited.includes(s.id))||stages.at(-1);
export const canPlay=(state,id)=>state.diagnosticSeen&&(state.visited.includes(id)||nextStage(state).id===id);
export const progress=state=>Math.round(state.visited.length/stages.length*100);
export const xp=state=>state.visited.length*XP_PER_STAGE;
function completed(state,id,mistakes,attempts){return {...state,visited:[...state.visited,id],practice:{...state.practice,[id]:{mistakes:Math.max(0,Number.isInteger(mistakes)?mistakes:0),attempts:safeAttempts(attempts)}}};}
export function reducer(state,event){
 switch(event.type){
 case 'start':if(state.started||!validCode(event.participant))return state;return {...state,started:true,startedAt:event.now??Date.now(),participant:event.participant,consent:event.consent===true};
 case 'answer':{const phase=event.phase;if(!['pre','post'].includes(phase)||!state.started||state.finishedAt!==null||phase==='pre'&&state.diagnosticSeen||phase==='post'&&state.visited.length!==stages.length)return state;const q=formsFor(state)[phase].find(q=>q.id===event.id);if(!q||!Number.isInteger(event.value)||event.value<0||event.value>=q.options.length||Object.hasOwn(state.answers[phase],q.id))return state;return {...state,answers:{...state.answers,[phase]:{...state.answers[phase],[q.id]:event.value}}};}
 case 'open':{const phase=event.phase;if(!['pre','post'].includes(phase)||!isComplete(state,phase)||state.open[phase]!==null||typeof event.value!=='string'||!event.value.trim()||phase==='post'&&state.visited.length!==stages.length)return state;const open={...state.open,[phase]:state.mode==='school'?'Etapa concluída':safeText(event.value.trim())};let learning=state.learning;
  if(phase==='post')for(const q of formsFor(state).post){
   const id=postErrors[q.concept]?.[state.answers.post[q.id]];
   if(id)learning=recordLearning(learning,{type:'assessment-hint',id});
  }
  return {...state,open,learning,diagnosticSeen:phase==='pre'?true:state.diagnosticSeen,finishedAt:phase==='post'?(event.now??Date.now()):state.finishedAt};}
 case 'complete':if(!stages.some(s=>s.id===event.id)||!canPlay(state,event.id)||state.visited.includes(event.id))return state;return completed(state,event.id,event.mistakes,event.attempts);
 case 'time':if(!state.started||state.finishedAt!==null||!routes.has(event.key)||!Number.isFinite(event.ms)||event.ms<=0)return state;return {...state,timings:{...state.timings,[event.key]:(state.timings[event.key]||0)+event.ms}};
 case 'rate':if(state.mode==='school'||!state.consent||state.finishedAt===null||!['pre','post'].includes(event.phase)||!rubric.some(r=>r.id===event.id)||typeof event.value!=='boolean')return state;return {...state,ratings:{...state.ratings,[event.phase]:{...state.ratings[event.phase],[event.id]:event.value}}};
 case 'notes':if(state.mode==='school'||!state.consent||state.finishedAt===null)return state;return {...state,observation:safeText(event.observation),adjustment:safeText(event.adjustment),feedback:[1,2,3,4,5].includes(event.feedback)?event.feedback:null};
 case 'revoke':return {...state,consent:false,ratings:blank(),feedback:null,observation:'',adjustment:''};

 case 'learning': {
  if (!state.diagnosticSeen) return state;
  const learning=recordLearning(state.learning,event.entry);
  return learning===state.learning?state:{...state,learning};
 }
 case 'open-coach': {
  if (!state.diagnosticSeen || state.coach?.required) return state;
  const id=event.region?nextIntervention(state.learning,event.region):event.id;
  if (!Object.hasOwn(interventions,id)) return state;
  if (state.coach?.id===id && !event.region && state.coach.step!=='result') return state;
  const required=Boolean(event.region);
  const learning=recordLearning(state.learning,{type:'teach',id,required});
  if (learning===state.learning) return state;
  return {...state,learning,coach:{id,required,step:'explain',answer:null}};
 }
 case 'coach-next': {
  if (!['explain','demo'].includes(state.coach?.step)) return state;
  return {...state,coach:{...state.coach,step:state.coach.step==='explain'?'demo':'check'}};
 }
 case 'coach-answer': {
  if (state.coach?.step!=='check') return state;
  const learning=recordLearning(state.learning,{type:'transfer',id:state.coach.id,value:event.value,afterAssessment:state.finishedAt!==null});
  return learning===state.learning?state:{...state,learning,coach:{...state.coach,step:'result',answer:event.value}};
 }
 case 'close-coach':return !state.coach||state.coach.required&&state.coach.step!=='result'?state:{...state,coach:null};
 case 'reset':return initial(state.mode);
 default:return state;
 }
}
