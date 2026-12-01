import {gamesFor,sortItems} from './content.js';
export const newSession=(id,mode='global')=>({id,mode,rate:5,index:0,converted:false,shares:0,layers:[],minted:false,custody:null,received:false,blocks:[],activeBlock:null,allocation:50,allocationChanged:false,events:[],activeEvent:0,answer:null,checked:false,mistakes:0,attemptLog:[],revealed:[],sortSelected:null,sortPlaced:[],sortError:false,completed:false});
export const currentStep=s=>gamesFor(s.mode)[s.id]?.steps[s.index];
const add=(xs,x)=>xs.includes(x)?xs:[...xs,x];
const choiceStep=step=>step?.type==='question'||step?.type==='risk';
export function ready(s){
 const step=currentStep(s);
 switch(step?.type){
 case 'teach':return true;
 case 'risk-demo':return s.revealed.includes(s.index);
 case 'sort':return s.sortPlaced.length===sortItems.length;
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
function advance(s){
 if (s.index===gamesFor(s.mode)[s.id].steps.length-1) return {...s,completed:true};
 return {...s,index:s.index+1,answer:null,checked:false};
}
export function gameReducer(s,e){
 if(!s||s.completed)return s;
 const step=currentStep(s),type=step?.type;
 switch(e.type){
 case 'reveal':return type==='risk-demo'?{...s,revealed:add(s.revealed,s.index)}:s;
 case 'sort-select':return type==='sort'&&[0,1,2].includes(e.value)&&!s.sortPlaced.includes(e.value)?{...s,sortSelected:e.value,sortError:false}:s;
 case 'sort-place':{if(type!=='sort'||s.sortSelected===null||![0,1,2].includes(e.value))return s;const good=sortItems[s.sortSelected].target===e.value;return {...s,sortPlaced:good?add(s.sortPlaced,s.sortSelected):s.sortPlaced,sortSelected:good?null:s.sortSelected,sortError:!good,mistakes:s.mistakes+(good?0:1),attemptLog:[...s.attemptLog,{step:s.index,type:'sort',value:e.value,correct:good}]};}
 case 'school-rate':return type==='convert'&&s.mode==='school'&&[4,5,6].includes(e.value)?{...s,rate:e.value,converted:true}:s;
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
 case 'check':if(!choiceStep(step)||s.checked||s.answer===null)return s;return {...s,checked:true,mistakes:s.mistakes+(s.answer===step.correct?0:1),attemptLog:[...s.attemptLog,{step:s.index,type:step.type,value:s.answer,correct:s.answer===step.correct}]};
 case 'retry':return choiceStep(step)&&s.checked&&s.answer!==step.correct?{...s,answer:null,checked:false}:s;
 case 'continue-after-feedback':
  if(!choiceStep(step)||!s.checked||s.answer===step.correct)return s;
  return advance(s);
 case 'next':return ready(s)?advance(s):s;
 default:return s;
 }
}
