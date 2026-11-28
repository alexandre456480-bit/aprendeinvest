import {stages} from '../worlds.js';
export const KEY='aprendeinvest-global-preview-v1';
export const initial=()=>({version:1,started:false,visited:[],diagnosticSeen:false,updatedAt:null});
export function sanitize(raw){
 if(!raw||typeof raw!=='object')return initial();
 return {version:1,started:raw.started===true,visited:[...new Set(Array.isArray(raw.visited)?raw.visited.filter(x=>stages.some(s=>s.id===x)):[])],diagnosticSeen:raw.diagnosticSeen===true,updatedAt:typeof raw.updatedAt==='string'?raw.updatedAt:null};
}
export function load(storage){try{return sanitize(JSON.parse(storage.getItem(KEY)||'null'));}catch{return initial();}}
export function persist(storage,state){try{storage.setItem(KEY,JSON.stringify(state));return true;}catch{return false;}}
export function reducer(state,event){
 switch(event.type){
 case 'start':return {...state,started:true,updatedAt:new Date().toISOString()};
 case 'diagnostic':return {...state,started:true,diagnosticSeen:true,updatedAt:new Date().toISOString()};
 case 'visit':if(!stages.some(s=>s.id===event.id))return state;return {...state,started:true,visited:[...new Set([...state.visited,event.id])],updatedAt:new Date().toISOString()};
 case 'reset':return initial();
 default:return state;
 }
}
export const nextStage=state=>stages.find(s=>!state.visited.includes(s.id))||stages.at(-1);
export const progress=state=>Math.round(state.visited.length/stages.length*100);
