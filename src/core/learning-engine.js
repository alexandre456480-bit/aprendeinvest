import {concepts,rubric} from '../data/assessments.js';
import {formsFor} from '../data/curriculum.js';
export const assessmentStatus=Object.freeze({available:true,reason:'Avaliação objetiva e explicação aberta são medidas distintas.'});
export const isComplete=(state,phase)=>formsFor(state)[phase].every(q=>Number.isInteger(state.answers?.[phase]?.[q.id]));
export function score(state,phase){if(!isComplete(state,phase))return null;return formsFor(state)[phase].filter(q=>state.answers[phase][q.id]===q.correct).length;}
export function report(state){const forms=formsFor(state),before=score(state,'pre'),after=score(state,'post');return {before,after,delta:before===null||after===null?null:(after-before)*20,concepts:concepts.map(([id,label])=>{const a=forms.pre.find(q=>q.concept===id),b=forms.post.find(q=>q.concept===id);return {id,label,before:Number.isInteger(state.answers.pre[a.id])?state.answers.pre[a.id]===a.correct:null,after:Number.isInteger(state.answers.post[b.id])?state.answers.post[b.id]===b.correct:null};})};}
export function conceptStatus(state,id){const r=report(state).concepts.find(x=>x.id===id);return r?.after===true?'correct':r?.after===false?'review':state.visited.includes(id)?'practiced':'not-explored';}
export const reviewScore=(state,phase)=>rubric.every(r=>typeof state.ratings?.[phase]?.[r.id]==='boolean')?rubric.filter(r=>state.ratings[phase][r.id]).length:null;
export const elapsedSeconds=state=>state.startedAt===null?0:Math.max(0,Math.round(((state.finishedAt??Date.now())-state.startedAt)/1000));
export const activeSeconds=state=>Math.round(Object.values(state.timings).reduce((a,b)=>a+b,0)/1000);
export const formatTime=s=>Math.floor(s/60)+'min '+String(s%60).padStart(2,'0')+'s';
