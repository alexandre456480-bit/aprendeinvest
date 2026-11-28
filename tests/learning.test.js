import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,reducer,sanitize,canPlay,xp} from '../src/core/state.js';
import {forms,rubric,revisions} from '../src/data/assessments.js';
import {report,isComplete,needsReview,reviewScore,elapsedSeconds,activeSeconds} from '../src/core/learning-engine.js';
import {evidence,toCSV} from '../src/core/export.js';
import {assessmentView,reportView,researchView} from '../src/pages/assessment.js';
import {stages} from '../src/worlds.js';
const start=(consent=true)=>reducer(initial(),{type:'start',participant:'PABC123',consent,now:1000});
const fill=(s,phase,correct)=>forms[phase].reduce((x,q,i)=>reducer(x,{type:'answer',phase,id:q.id,value:correct(i)?q.correct:3}),s);
const pre=s=>reducer(fill(s,'pre',i=>i===0),{type:'open',phase:'pre',value:'Não sei explicar.'});
const full=(consent=true)=>{let s=pre(start(consent));for(const {id} of stages)s=reducer(s,{type:'complete',id,mistakes:0});s=reducer(s,{type:'time',key:'stage/risk',ms:60000});return reducer(fill(s,'post',()=>true),{type:'open',phase:'post',value:'O registro não impede perdas cambiais.',now:721000});};
test('paired forms have distinct prompts, one item per concept, and valid answers',()=>{
 assert.equal(forms.pre.length,5);assert.equal(forms.post.length,5);
 assert.deepEqual(forms.pre.map(q=>q.concept),forms.post.map(q=>q.concept));
 for(let i=0;i<5;i++){const a=forms.pre[i],b=forms.post[i];assert.notEqual(a.prompt,b.prompt);assert.notEqual(a.id,b.id);for(const q of [a,b]){assert.equal(q.options.length,4);assert.ok(q.correct>=0&&q.correct<3);}}
});
test('prerequisites, immutable answers and no premature post-test',()=>{
 let s=start();assert.equal(canPlay(s,'frontiers'),false);assert.equal(reducer(s,{type:'complete',id:'frontiers'}),s);
 assert.equal(reducer(s,{type:'answer',phase:'post',id:'b1',value:0}),s);
 const q=forms.pre[0];s=reducer(s,{type:'answer',phase:'pre',id:q.id,value:3});assert.equal(reducer(s,{type:'answer',phase:'pre',id:q.id,value:q.correct}),s);
 assert.equal(reducer(s,{type:'open',phase:'pre',value:'x'}),s);
});
test('adaptive review gates progression, records result, caps at two and never doubles XP',()=>{
 let s=pre(start());for(const id of ['frontiers','shares']){assert.equal(needsReview(s,id,1),true);s=reducer(s,{type:'complete',id,mistakes:1,review:true});assert.equal(s.pending.id,id);assert.equal(canPlay(s,id),false);assert.equal(sanitize(s).pending.id,id);s=reducer(s,{type:'review',value:revisions[id].correct});assert.equal(s.reviews[id].correct,true);assert.equal(s.pending,null);}
 assert.equal(needsReview(s,'tokens',3),false);s=reducer(s,{type:'complete',id:'tokens',mistakes:3,review:true});assert.equal(s.pending,null);assert.equal(xp(s),60);assert.equal(reducer(s,{type:'complete',id:'tokens'}),s);
});
test('real scores, no fabricated data and round trip persistence',()=>{
 const empty=start();assert.equal(report(empty).before,null);assert.equal(evidence(empty),null);
 const s=full();assert.equal(report(s).before,1);assert.equal(report(s).after,5);assert.equal(report(s).delta,80);assert.equal(elapsedSeconds(s),720);assert.equal(activeSeconds(s),60);assert.equal(sanitize(s).finishedAt,s.finishedAt);assert.deepEqual(report(sanitize(s)),report(s));assert.equal(xp(s),140);
});
test('consent, human rubric and safe export',()=>{
 assert.equal(evidence(full(false)),null);let s=full();assert.equal(reviewScore(s,'post'),null);
 for(const r of rubric)s=reducer(s,{type:'rate',phase:'post',id:r.id,value:true});assert.equal(reviewScore(s,'post'),3);
 s=reducer(s,{type:'notes',observation:'=HYPERLINK("x")',adjustment:'Ajuste de contraste',feedback:4});
 const out=evidence(s);assert.equal(out.participant,'PABC123');assert.equal(out.teachBack.preScore,null);assert.equal(out.teachBack.postScore,3);assert.ok(toCSV(out).includes("'=HYPERLINK"));assert.ok(!('name' in out));assert.equal(evidence(reducer(s,{type:'revoke'})),null);
});
test('views do not reveal assessment answers, escape research text, and show real results',()=>{
 const s=start();assert.match(assessmentView(s,'pre'),/Confirmar resposta/);assert.ok(!assessmentView(s,'pre').includes('correct'));
 const done=full();assert.match(reportView(done),/\+80 pp/);assert.match(reportView(done),/1\/5/);assert.match(reportView(done),/5\/5/);assert.match(researchView({...done,open:{...done.open,pre:'<script>alert(1)</script>'}}),/&lt;script&gt;/);
});
