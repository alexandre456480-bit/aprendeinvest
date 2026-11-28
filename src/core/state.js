import {stages} from '../worlds.js';
export const KEY='aprendeinvest-global-play-v2';
export const XP_PER_STAGE=20;
export const initial=()=>({version:2,started:false,visited:[],diagnosticSeen:false,updatedAt:null});
export function sanitize(raw){
 if(!raw||typeof raw!=='object')return initial();
 const ids=Array.isArray(raw.visited)?raw.visited:[];
 const visited=[];for(const stage of stages){if(!ids.includes(stage.id))break;visited.push(stage.id);}
 return {version:2,started:raw.started===true||visited.length>0,visited,diagnosticSeen:raw.diagnosticSeen===true,updatedAt:typeof raw.updatedAt==='string'?raw.updatedAt:null};
}
export function load(storage){try{return sanitize(JSON.parse(storage.getItem(KEY)||'null'));}catch{return initial();}}
export function persist(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export const nextStage=state=>stages.find(s=>!state.visited.includes(s.id))||stages.at(-1);
export const canPlay=(state,id)=>state.visited.includes(id)||nextStage(state).id===id;
export const progress=state=>Math.round(state.visited.length/stages.length*100);
export const xp=state=>state.visited.length*XP_PER_STAGE;
export function reducer(state,event){
 switch(event.type){
 case 'start':return {...state,started:true,updatedAt:new Date().toISOString()};
 case 'diagnostic':return {...state,started:true,diagnosticSeen:true,updatedAt:new Date().toISOString()};
 case 'complete':if(!stages.some(s=>s.id===event.id)||!canPlay(state,event.id)||state.visited.includes(event.id))return state;return {...state,started:true,visited:[...state.visited,event.id],updatedAt:new Date().toISOString()};
 case 'reset':return initial();
 default:return state;
 }
}
