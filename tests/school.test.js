import test from 'node:test';
import assert from 'node:assert/strict';
import {stages} from '../src/worlds.js';
import {schoolForms} from '../src/data/school.js';
import {lessonFor} from '../src/data/school-adaptive.js';
import {interventions} from '../src/data/adaptive.js';
import {initial, load, persist, reducer, sanitize, xp} from '../src/core/state.js';
import {knowledge,lessonMetrics} from '../src/core/adaptive.js';
import {evidence,toCSV} from '../src/core/export.js';
import {addSchool,aggregateSchool} from '../src/core/teacher.js';
import {report} from '../src/core/learning-engine.js';
import {schoolGames} from '../src/minigames/content.js';
import {gameReducer,newSession} from '../src/minigames/engine.js';

function schoolStart(){
 let s=reducer(initial('school'),{type:'start',participant:'PABC123',now:1000,consent:true});
 for(const q of schoolForms.pre)s=reducer(s,{type:'answer',phase:'pre',id:q.id,value:3});
 return reducer(s,{type:'open',phase:'pre',value:'Texto que não deve ser armazenado'});
}
const learn=(s,type,id,fields={})=>reducer(s,{type:'learning',entry:{type,id,...fields}});

function schoolJourney(){
 let s=schoolStart();
 for(const {id} of stages){
  s=learn(s,'start-lesson',id);
  s=learn(s,'lesson-time',id,{elapsed:500,visible:400});
  s=learn(s,'complete-lesson',id);
  s=reducer(s,{type:'complete',id});
 }
 for(const q of schoolForms.post)s=reducer(s,{type:'answer',phase:'post',id:q.id,value:q.correct});
 return reducer(s,{type:'open',phase:'post',value:'Outro texto que não deve ser armazenado',now:731000});
}

test('school and global have separate storage and school education stays fictional',()=>{
 const saved=new Map(),storage={getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)};
 let school=schoolStart(),global=reducer(initial(),{type:'start',participant:'PDEF456',now:1000,consent:true});
 assert.equal(persist(storage,school),true);
 assert.equal(persist(storage,global),true);
 assert.equal(load(storage,'school').participant,'PABC123');
 assert.equal(load(storage,'global').participant,'PDEF456');
 assert.equal(load(storage,'school').open.pre,'Etapa concluída');
 assert.equal(sanitize(school,'global').started,false);
 assert.equal(reducer(school,{type:'reset'}).mode,'school');
 for(const {id} of stages)assert.equal(schoolGames[id].steps[0].type,'teach');
 const index=schoolGames.frontiers.steps.findIndex(s=>s.type==='convert');
 const fx={...newSession('frontiers','school'),index};
 assert.equal(gameReducer(fx,{type:'school-rate',value:6}).rate,6);
 assert.equal(gameReducer(fx,{type:'school-rate',value:60}),fx);
 for(const [id,lesson] of Object.entries(interventions)){
  const candidate=lessonFor(id,'school');
  assert.notEqual(lesson.prompt,candidate.prompt);
  assert.equal(lesson.correct,candidate.correct);
 }
});

test('targeted interventions require teaching, survive reload, and never award extra XP',()=>{
 let s=schoolStart();
 s=reducer(s,{type:'open-coach',id:'foreign-better'});
 const cases=[['shares','share-right',1,'share-income'],['tokens','token-right',3,'token-liquid']];
 for(const [region,id,value,hypothesis] of cases){
  s=learn(s,'attempt',id,{value});
  s=reducer(s,{type:'open-coach',region});
  assert.equal(s.coach.id,hypothesis);
  assert.equal(s.coach.required,true);
  assert.equal(reducer(s,{type:'coach-answer',value:0}),s);
  s=sanitize(s);
  assert.equal(s.coach.step,'explain');
  s=reducer(reducer(s,{type:'coach-next'}),{type:'coach-next'});
  s=reducer(s,{type:'coach-answer',value:interventions[hypothesis].correct});
  assert.equal(s.coach.step,'result');
  s=reducer(s,{type:'close-coach'});
 }
 s=learn(s,'attempt','private-key',{value:2});
 assert.equal(reducer(s,{type:'open-coach',region:'wallet'}),s);
 assert.equal(xp(s),0);
 assert.equal(lessonMetrics(s.learning,'shares').transferCorrect,1);
 assert.equal(knowledge(s.learning).participation.recovered,true);
});

test('a verified transfer can resolve a later difficulty while leaving the assessment immutable',()=>{
 const done=schoolJourney();
 let s=learn(done,'assessment-hint','dollar-wins');
 const assessment=report(s);
 s=reducer(s,{type:'open-coach',id:'dollar-wins'});
 s=reducer(reducer(s,{type:'coach-next'}),{type:'coach-next'});
 s=reducer(s,{type:'coach-answer',value:interventions['dollar-wins'].correct});
 assert.deepEqual(report(s),assessment);
 assert.equal(knowledge(s.learning,[{concept:'risk',before:false,after:false}])['currency-risk'].status,'learning');
 assert.equal(sanitize(s).coach.step,'result');
});

test('school export excludes free text and teacher recomputes scores with validated input',()=>{
 const s=schoolJourney(),data=evidence(s);
 assert.equal(s.finishedAt,731000);
 for(const key of ['teachBack','observation','adjustment','feedback'])assert.ok(!Object.hasOwn(data,key));
 assert.equal(toCSV(data),'');
 const sessions=addSchool([],{...data,scores:{before:5,after:0}});
 const result=aggregateSchool(sessions);
 assert.equal(result.n,1);
 assert.equal(result.pre,0);
 assert.equal(result.post,5);
 assert.equal(result.delta,100);
 assert.equal(result.meanTime,730);
 assert.equal(result.lessons[0].completed,1);
 assert.equal(result.lessons[0].visible,400);
 assert.throws(()=>addSchool(sessions,data),/duplicada/);
 assert.throws(()=>addSchool([],{...data,curriculum:'global-v5'}),/incompatível/);
 assert.throws(()=>addSchool([],{...data,learning:{events:[null]}}),/inválido/);
 assert.throws(()=>addSchool([],{...data,learning:{events:[]}}),/incompleto/);
 assert.throws(()=>addSchool([],{...data,answers:{pre:[],post:data.answers.post}}),/incompleta/);
 assert.equal(evidence(reducer(s,{type:'revoke'})),null);
});
