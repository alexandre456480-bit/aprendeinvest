import {stages} from '../worlds.js';
import {forms,rubric,revisions} from '../data/assessments.js';
import {isComplete,MAX_REVIEWS} from './learning-engine.js';
export const KEY='aprendeinvest-global-learning-v3';
export const XP_PER_STAGE=20;
const blank=()=>({pre:{},post:{}});
export const initial=()=>({version:3,started:false,visited:[],diagnosticSeen:false,startedAt:null,finishedAt:null,participant:'',consent:false,answers:blank(),open:{pre:null,post:null},ratings:blank(),practice:{},reviews:{},pending:null,timings:{},feedback:null,observation:'',adjustment:''});
const safeText=(v,max=1000)=>typeof v==='string'?v.slice(0,max):'';
const safeAttempts=xs=>Array.isArray(xs)?xs.filter(a=>a&&Number.isInteger(a.step)&&a.step>=0&&a.step<20&&['question','risk','sort'].includes(a.type)&&Number.isInteger(a.value)&&a.value>=0&&a.value<4&&typeof a.correct==='boolean').slice(0,250).map(a=>({step:a.step,type:a.type,value:a.value,correct:a.correct})):[];
const validTime=v=>Number.isFinite(v)&&v>=0?v:null;
const validCode=v=>typeof v==='string'&&/^P[0-9A-F]{6}$/.test(v);
const routes=new Set(['diagnostic','assessment','teachback-pre','teachback-post',...stages.map(s=>'stage/'+s.id),...stages.map(s=>'review/'+s.id),'journey','lab','wallet','progress','glossary','result']);
export function sanitize(raw){
 const s=initial();if(!raw||typeof raw!=='object'||raw.version!==3)return s;
 s.startedAt=validTime(raw.startedAt);s.started=raw.started===true&&s.startedAt!==null;s.consent=raw.consent===true;s.participant=validCode(raw.participant)?raw.participant:'';
 if(!s.started||!s.participant)return initial();
 for(const phase of ['pre','post']){
  for(const q of forms[phase]){const v=raw.answers?.[phase]?.[q.id];if(Number.isInteger(v)&&v>=0&&v<q.options.length)s.answers[phase][q.id]=v;}
  if(typeof raw.open?.[phase]==='string')s.open[phase]=safeText(raw.open[phase]);
  for(const r of rubric)if(typeof raw.ratings?.[phase]?.[r.id]==='boolean')s.ratings[phase][r.id]=raw.ratings[phase][r.id];
 }
 s.diagnosticSeen=isComplete(s,'pre')&&s.open.pre!==null;
 if(s.diagnosticSeen){for(const stage of stages){if(!Array.isArray(raw.visited)||!raw.visited.includes(stage.id))break;s.visited.push(stage.id);const p=raw.practice?.[stage.id];if(p&&Number.isInteger(p.mistakes)&&p.mistakes>=0)s.practice[stage.id]={mistakes:p.mistakes,attempts:safeAttempts(p.attempts)};}}
 for(const id of s.visited){const r=raw.reviews?.[id];if(r&&revisions[id]&&Number.isInteger(r.answer)&&r.answer>=0&&r.answer<revisions[id].options.length&&Object.keys(s.reviews).length<MAX_REVIEWS)s.reviews[id]={answer:r.answer,correct:r.answer===revisions[id].correct};}
 const pendingId=raw.pending?.id;if(s.diagnosticSeen&&pendingId===stages[s.visited.length]?.id&&Object.keys(s.reviews).length<MAX_REVIEWS&&Number.isInteger(raw.pending?.mistakes)&&raw.pending.mistakes>0)s.pending={id:pendingId,mistakes:raw.pending.mistakes,attempts:safeAttempts(raw.pending.attempts)};
 if(s.visited.length!==stages.length){s.answers.post={};s.open.post=null;s.ratings.post={};}
 const end=validTime(raw.finishedAt);if(s.visited.length===stages.length&&isComplete(s,'post')&&s.open.post!==null&&end!==null&&end>=s.startedAt)s.finishedAt=end;
 for(const [key,v] of Object.entries(raw.timings||{}))if(routes.has(key)&&Number.isFinite(v)&&v>=0)s.timings[key]=v;
 if(s.consent&&s.finishedAt){s.feedback=[1,2,3,4,5].includes(raw.feedback)?raw.feedback:null;s.observation=safeText(raw.observation);s.adjustment=safeText(raw.adjustment);}else{s.ratings=blank();}
 return s;
}
export function load(storage){try{return sanitize(JSON.parse(storage.getItem(KEY)||'null'));}catch{return initial();}}
export function persist(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export const nextStage=state=>stages.find(s=>!state.visited.includes(s.id))||stages.at(-1);
export const canPlay=(state,id)=>state.diagnosticSeen&&!state.pending&&(state.visited.includes(id)||nextStage(state).id===id);
export const progress=state=>Math.round(state.visited.length/stages.length*100);
export const xp=state=>state.visited.length*XP_PER_STAGE;
function completed(state,id,mistakes,attempts){return {...state,visited:[...state.visited,id],practice:{...state.practice,[id]:{mistakes:Math.max(0,Number.isInteger(mistakes)?mistakes:0),attempts:safeAttempts(attempts)}},pending:null};}
export function reducer(state,event){
 switch(event.type){
 case 'start':if(state.started||!validCode(event.participant))return state;return {...state,started:true,startedAt:event.now??Date.now(),participant:event.participant,consent:event.consent===true};
 case 'answer':{const phase=event.phase;if(!['pre','post'].includes(phase)||!state.started||state.finishedAt!==null||phase==='pre'&&state.diagnosticSeen||phase==='post'&&state.visited.length!==stages.length)return state;const q=forms[phase].find(q=>q.id===event.id);if(!q||!Number.isInteger(event.value)||event.value<0||event.value>=q.options.length||Object.hasOwn(state.answers[phase],q.id))return state;return {...state,answers:{...state.answers,[phase]:{...state.answers[phase],[q.id]:event.value}}};}
 case 'open':{const phase=event.phase;if(!['pre','post'].includes(phase)||!isComplete(state,phase)||state.open[phase]!==null||typeof event.value!=='string'||!event.value.trim()||phase==='post'&&state.visited.length!==stages.length)return state;const open={...state.open,[phase]:safeText(event.value.trim())};return {...state,open,diagnosticSeen:phase==='pre'?true:state.diagnosticSeen,finishedAt:phase==='post'?(event.now??Date.now()):state.finishedAt};}
 case 'complete':if(!stages.some(s=>s.id===event.id)||!canPlay(state,event.id)||state.visited.includes(event.id))return state;if(event.review===true&&revisions[event.id]&&event.mistakes>0&&Object.keys(state.reviews).length<MAX_REVIEWS)return {...state,pending:{id:event.id,mistakes:event.mistakes,attempts:safeAttempts(event.attempts)}};return completed(state,event.id,event.mistakes,event.attempts);
 case 'review':{const p=state.pending;if(!p||!Number.isInteger(event.value)||event.value<0||event.value>=revisions[p.id].options.length)return state;return {...completed(state,p.id,p.mistakes,p.attempts),reviews:{...state.reviews,[p.id]:{answer:event.value,correct:event.value===revisions[p.id].correct}}};}
 case 'time':if(!state.started||state.finishedAt!==null||!routes.has(event.key)||!Number.isFinite(event.ms)||event.ms<=0)return state;return {...state,timings:{...state.timings,[event.key]:(state.timings[event.key]||0)+event.ms}};
 case 'rate':if(!state.consent||state.finishedAt===null||!['pre','post'].includes(event.phase)||!rubric.some(r=>r.id===event.id)||typeof event.value!=='boolean')return state;return {...state,ratings:{...state.ratings,[event.phase]:{...state.ratings[event.phase],[event.id]:event.value}}};
 case 'notes':if(!state.consent||state.finishedAt===null)return state;return {...state,observation:safeText(event.observation),adjustment:safeText(event.adjustment),feedback:[1,2,3,4,5].includes(event.feedback)?event.feedback:null};
 case 'revoke':return {...state,consent:false,ratings:blank(),feedback:null,observation:'',adjustment:''};
 case 'reset':return initial();
 default:return state;
 }
}
