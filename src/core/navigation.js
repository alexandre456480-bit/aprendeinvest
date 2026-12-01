import {stages} from '../worlds.js';
const pages=new Set(['welcome','diagnostic','journey','lab','wallet','progress','glossary','result','consent','assessment','teachback-pre','teachback-post','research','experiences','teacher','reinforce','coach']);
export function parseRoute(hash){
 const value=String(hash||'').replace(/^#\/?/,'');
 if(value.startsWith('stage/')){const id=value.slice(6);if(stages.some(s=>s.id===id))return {page:'stage',id};}
 return {page:pages.has(value)?value:'experiences',id:null};
}
export function href(page,id){return '#/'+(page==='stage'?'stage/'+id:page);}
