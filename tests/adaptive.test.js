import {test} from 'node:test';
import assert from 'node:assert/strict';
import {competencies, interventions, practiceChecks} from '../src/data/adaptive.js';
import {knowledge, nextIntervention, recordLearning} from '../src/core/adaptive.js';

test('competencies have distinct stable IDs and every distractor selects a specific lesson',()=>{
 assert.equal(Object.keys(competencies).length,21);
 for(const check of Object.values(practiceChecks)){
  assert.equal(check.errors[check.correct],null);
  for(const id of check.errors.filter(Boolean)) assert.ok(interventions[id]);
 }
});
test('a transfer in a new context can show recovery without awarding mastery on an isolated answer',()=>{
 let log=recordLearning({}, {type:'attempt',id:'token-right',value:0});
 assert.equal(knowledge(log).representation.status,'difficulty');
 assert.equal(nextIntervention(log,'tokens'),'token-profit');
 log=recordLearning(log,{type:'teach',id:'token-profit',required:true});
 assert.equal(knowledge(log).representation.status,'review');
 log=recordLearning(log,{type:'transfer',id:'token-profit',value:interventions['token-profit'].correct});
 assert.equal(knowledge(log).representation.status,'learning');
 assert.equal(knowledge(log).representation.recovered,true);
 log=recordLearning(log,{type:'attempt',id:'token-right',value:2});
 assert.equal(knowledge(log).representation.status,'demonstrated');
});
