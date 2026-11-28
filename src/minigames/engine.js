import {games} from './content.js';
export const newSession=id=>({id,index:0,converted:false,shares:0,layers:[],minted:false,custody:null,received:false,blocks:[],activeBlock:null,allocation:50,allocationChanged:false,events:[],activeEvent:0,answer:null,checked:false,mistakes:0,firstTry:0,completed:false});
export const currentStep=s=>games[s.id]?.steps[s.index];
const add=(xs,x)=>xs.includes(x)?xs:[...xs,x];
const choiceStep=step=>step?.type==='question'||step?.type==='risk';
export function ready(s){
 const step=currentStep(s);
 switch(step?.type){
 case 'convert':return s.converted;
 case 'shares':return s.shares===2;
 case 'token':return s.layers.length===3&&s.minted;
 case 'wallet':return s.received&&s.custody!==null;
 case 'records':return s.blocks.length===3;
 case 'diversify':return s.allocationChanged&&s.events.length===3;
 case 'question':case 'risk':return s.checked&&s.answer===step.correct;
 default:return false;
 }
}
export function gameReducer(s,e){
 if(!s||s.completed)return s;
 const step=currentStep(s),type=step?.type;
 switch(e.type){
 case 'convert':return type==='convert'?{...s,converted:true}:s;
 case 'shares':return type==='shares'&&Number.isInteger(e.value)?{...s,shares:Math.max(0,Math.min(10,e.value))}:s;
 case 'layer':return type==='token'&&[0,1,2].includes(e.value)?{...s,layers:add(s.layers,e.value)}:s;
 case 'mint':return type==='token'&&s.layers.length===3?{...s,minted:true}:s;
 case 'custody':return type==='wallet'&&!s.received&&['self','service'].includes(e.value)?{...s,custody:e.value}:s;
 case 'receive':return type==='wallet'&&s.custody?{...s,received:true}:s;
 case 'block':return type==='records'&&[0,1,2].includes(e.value)?{...s,blocks:add(s.blocks,e.value),activeBlock:e.value}:s;
 case 'allocation':return type==='diversify'&&Number.isFinite(e.value)?{...s,allocation:Math.max(0,Math.min(100,e.value)),allocationChanged:true}:s;
 case 'event':return type==='diversify'&&[0,1,2].includes(e.value)?{...s,events:add(s.events,e.value),activeEvent:e.value}:s;
 case 'answer':return choiceStep(step)&&!s.checked&&Number.isInteger(e.value)&&e.value>=0&&e.value<step.options.length?{...s,answer:e.value}:s;
 case 'check':if(!choiceStep(step)||s.checked||s.answer===null)return s;return {...s,checked:true,mistakes:s.mistakes+(s.answer===step.correct?0:1),firstTry:s.firstTry+(s.answer===step.correct?1:0)};
 case 'retry':return choiceStep(step)&&s.checked&&s.answer!==step.correct?{...s,answer:null,checked:false}:s;
 case 'next':if(!ready(s))return s;if(s.index===games[s.id].steps.length-1)return {...s,completed:true};return {...s,index:s.index+1,answer:null,checked:false};
 default:return s;
 }
}
