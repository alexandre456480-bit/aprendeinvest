import {forms,concepts,rubric,revisions} from '../data/assessments.js';
export const MAX_REVIEWS=2;
export const assessmentStatus=Object.freeze({available:true,reason:'Avaliação objetiva e explicação aberta são medidas distintas.'});
export const isComplete=(state,phase)=>forms[phase].every(q=>Number.isInteger(state.answers?.[phase]?.[q.id]));
export function score(state,phase){if(!isComplete(state,phase))return null;return forms[phase].filter(q=>state.answers[phase][q.id]===q.correct).length;}
export function report(state){const before=score(state,'pre'),after=score(state,'post');return {before,after,delta:before===null||after===null?null:(after-before)*20,concepts:concepts.map(([id,label])=>{const a=forms.pre.find(q=>q.concept===id),b=forms.post.find(q=>q.concept===id);return {id,label,before:Number.isInteger(state.answers.pre[a.id])?state.answers.pre[a.id]===a.correct:null,after:Number.isInteger(state.answers.post[b.id])?state.answers.post[b.id]===b.correct:null};})};}
export function conceptStatus(state,id){const r=report(state).concepts.find(x=>x.id===id);return r?.after===true?'correct':r?.after===false?'review':state.visited.includes(id)?'practiced':'not-explored';}
export const needsReview=(state,id,mistakes)=>mistakes>0&&!!revisions[id]&&!state.visited.includes(id)&&Object.keys(state.reviews).length<MAX_REVIEWS;
export const reviewScore=(state,phase)=>rubric.every(r=>typeof state.ratings?.[phase]?.[r.id]==='boolean')?rubric.filter(r=>state.ratings[phase][r.id]).length:null;
export const elapsedSeconds=state=>state.startedAt===null?0:Math.max(0,Math.round(((state.finishedAt??Date.now())-state.startedAt)/1000));
export const activeSeconds=state=>Math.round(Object.values(state.timings).reduce((a,b)=>a+b,0)/1000);
export const formatTime=s=>Math.floor(s/60)+'min '+String(s%60).padStart(2,'0')+'s';
