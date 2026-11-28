import test from 'node:test';
import assert from 'node:assert/strict';
import {stages} from '../src/worlds.js';
import {forms} from '../src/data/assessments.js';
import {initial,reducer,canPlay,xp,sanitize} from '../src/core/state.js';
import {games,sortItems,riskValue,diversifiedValue,events} from '../src/minigames/content.js';
import {newSession,currentStep,ready,gameReducer} from '../src/minigames/engine.js';
import {gameView} from '../src/minigames/view.js';
const act=(s,type,value)=>gameReducer(s,{type,value});
function prepared(){let s=reducer(initial(),{type:'start',participant:'PABC123',now:1000});for(const q of forms.pre)s=reducer(s,{type:'answer',phase:'pre',id:q.id,value:q.correct});return reducer(s,{type:'open',phase:'pre',value:'Exemplo de teste'});}
test('financial scenarios use multiplicative FX and market returns',()=>{
 assert.equal(riskValue(10,-15),935);assert.equal(riskValue(-10,20),1080);assert.equal(diversifiedValue(50,events[2]),825);
});
test('completion is sequential and rewards are idempotent',()=>{
 let state=prepared();assert.equal(canPlay(state,'tokens'),false);assert.equal(reducer(state,{type:'complete',id:'tokens'}),state);
 for(const {id} of stages)state=reducer(state,{type:'complete',id});
 assert.equal(xp(state),140);assert.equal(reducer(state,{type:'complete',id:'frontiers'}),state);assert.deepEqual(sanitize({visited:['tokens']}).visited,[]);
});
test('every minigame can be finished; wrong answers and skipped steps cannot advance',()=>{
 let state=prepared();
 for(const {id} of stages){
  let s=newSession(id);
  for(const step of games[id].steps){
   assert.equal(currentStep(s),step);if(step.type!=='teach')assert.equal(act(s,'next'),s);
   switch(step.type){
    case 'teach':assert.match(gameView(state,id,s),/GUARDE ISSO/);assert.ok(!gameView(state,id,s).includes('data-game="answer"'));break;
    case 'risk-demo':assert.equal(ready(s),false);s=act(s,'reveal');assert.match(gameView(state,id,s),/O que aconteceu/);break;
    case 'convert':s=act(s,'convert');break;
    case 'shares':s=act(s,'shares',3);assert.equal(ready(s),false);s=act(s,'shares',2);break;
    case 'token':assert.equal(act(s,'mint'),s);for(let i=0;i<3;i++)s=act(s,'layer',i);s=act(s,'mint');break;
    case 'wallet':assert.equal(act(s,'receive'),s);s=act(s,'custody','self');s=act(s,'receive');break;
    case 'records':for(let i=0;i<3;i++)s=act(s,'block',i);break;
    case 'diversify':s=act(s,'allocation',25);for(let i=0;i<3;i++)s=act(s,'event',i);break;
    case 'sort':s=act(s,'sort-select',0);s=act(s,'sort-place',0);assert.equal(s.sortError,true);assert.equal(ready(s),false);for(let i=0;i<3;i++){s=act(s,'sort-select',i);s=act(s,'sort-place',sortItems[i].target);}break;
    case 'question':case 'risk':s=act(s,'answer',(step.correct+1)%step.options.length);s=act(s,'check');assert.equal(ready(s),false);assert.equal(act(s,'next'),s);s=act(s,'retry');s=act(s,'answer',step.correct);s=act(s,'check');break;
   }
   assert.equal(ready(s),true);assert.match(gameView(state,id,s),/game-panel/);s=act(s,'next');
  }
  assert.equal(s.completed,true);state=reducer(state,{type:'complete',id});assert.match(gameView(state,id,{...s,earned:true}),/\+20 XP/);assert.match(gameView(state,id,{...s,earned:false}),/Já conquistado/);
 }
 assert.equal(xp(state),140);
});

test('every region teaches before interactions; practice is reduced and risk examples are explanatory',()=>{
 let teachings=0,questions=0,demos=0;for(const {id} of stages){const steps=games[id].steps;assert.equal(steps[0].type,'teach');const firstPractice=steps.findIndex(s=>s.type!=='teach');assert.ok(firstPractice>=1);assert.ok(steps.slice(firstPractice).every(s=>s.type!=='teach'));teachings+=firstPractice;questions+=steps.filter(s=>s.type==='question'||s.type==='risk').length;demos+=steps.filter(s=>s.type==='risk-demo').length;}assert.equal(teachings,13);assert.equal(questions,5);assert.equal(demos,3);
});
