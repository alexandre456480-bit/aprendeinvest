import {stages} from './worlds.js';
import {load,persist,reducer,nextStage,canPlay} from './core/state.js';
import {parseRoute,href} from './core/navigation.js';
import {shell,welcome,journey,stage,laboratory,wallet,progressPage,glossaryPage} from './pages/views.js';
import {newSession,gameReducer,currentStep} from './minigames/engine.js';
import {gameView} from './minigames/view.js';
import {curriculumFor,formsFor} from './data/curriculum.js';
import {sortChecks} from './data/adaptive.js';
import {addSchool,FILE_LIMIT,TEACHER_KEY} from './core/teacher.js';
import {entryView,schoolWelcome} from './pages/entry.js';
import {coachView,reinforceView} from './pages/knowledge.js';
import {teacherView} from './pages/teacher.js';
import {isComplete} from './core/learning-engine.js';
import {evidence,toCSV} from './core/export.js';
import {consentView,assessmentView,teachback,reportView,researchView} from './pages/assessment.js';
const app=document.querySelector('#app'),overlay=document.querySelector('#overlay'),announce=document.querySelector('#announce');
let storage;try{storage=window.localStorage;}catch{storage=null;}
const MODE_KEY='aprendeinvest-experience';
const localStates=new Map();
let storageWritable=true;
function readLocal(key){try{return storage?.getItem(key);}catch{return null;}}
let mode=curriculumFor(readLocal(MODE_KEY)).id;
let teacherSessions=[],teacherFeedback=[],teacherQueue=Promise.resolve(),teacherGeneration=0;
try {
 const stored=JSON.parse(readLocal(TEACHER_KEY)||'[]');
 if(Array.isArray(stored))for(const data of stored)try{teacherSessions=addSchool(teacherSessions,data);}catch{}
}catch{}
let lessonStart=null,lessonVisibleStart=null,lessonId=null;
let state=load(storage,mode),route=parseRoute(location.hash),lastFocus=null,session=null,clockKey=null,clockStart=null,selectedAnswer=null;
let motionOff=false;try{motionOff=storage?.getItem('aprendeinvest-motion')==='off';}catch{}
function applyMotion(){document.documentElement.dataset.motion=motionOff?'off':'auto';for(const b of document.querySelectorAll('[data-action="motion"]'))b.setAttribute('aria-pressed',String(motionOff));}
const notify=message=>{announce.textContent=message;};
function dispatch(event){
 const updated=reducer(state,event);
 if(updated===state)return;
 state=updated;
 localStates.set(state.mode,state);
 storageWritable=persist(storage,state);
 if(!storageWritable)notify('Progresso disponível nesta aba; armazenamento local indisponível.');
}
const pages={experiences:entryView,teacher:()=>teacherView(teacherSessions,teacherFeedback),coach:coachView,reinforce:reinforceView,welcome:s=>s.mode==='school'?schoolWelcome(s):welcome(s),journey,stage,lab:laboratory,wallet,progress:progressPage,glossary:glossaryPage,result:reportView,research:researchView,consent:consentView,diagnostic:s=>assessmentView(s,'pre',selectedAnswer),assessment:s=>assessmentView(s,'post',selectedAnswer),'teachback-pre':s=>teachback(s,'pre'),'teachback-post':s=>teachback(s,'post')};
function routeGuard(r){
 const p=r.page;
 if(['experiences','teacher','welcome'].includes(p))return r;
 if(!state.started)return ['welcome','consent'].includes(p)?r:{page:'consent',id:null};
 if(!state.diagnosticSeen){const target=isComplete(state,'pre')?'teachback-pre':'diagnostic';return {page:target,id:null};}
 if(state.coach?.required)return {page:'coach',id:null};
 if(p==='coach'&&!state.coach)return {page:'reinforce',id:null};
 if(state.finishedAt===null&&Object.keys(state.answers.post).length>0)return {page:isComplete(state,'post')?'teachback-post':'assessment',id:null};
 if(['consent','diagnostic','teachback-pre'].includes(p))return {page:'journey',id:null};
 if(['assessment','teachback-post','result'].includes(p)){
  if(state.finishedAt!==null)return {page:'result',id:null};
  if(state.visited.length!==stages.length)return {page:'journey',id:null};
  return {page:isComplete(state,'post')?'teachback-post':'assessment',id:null};
 }
 return r;
}
function flushClock(){
 flushLesson();
 if(clockStart!==null&&clockKey){const ms=Math.max(0,performance.now()-clockStart);dispatch({type:'time',key:clockKey,ms});}
 clockStart=null;clockKey=null;
}
function resumeClock(){
 if(!state.started||state.finishedAt!==null||document.visibilityState==='hidden')return;
 clockKey=route.page==='stage'?'stage/'+route.id:route.page;
 clockStart=performance.now();
}
function learn(type,id,details={}){dispatch({type:'learning',entry:{type,id,...details}});}
function flushLesson(){
 if(lessonStart===null)return;
 const now=performance.now();
 learn('lesson-time',lessonId,{elapsed:now-lessonStart,visible:lessonVisibleStart===null?0:now-lessonVisibleStart});
 lessonStart=lessonVisibleStart=lessonId=null;
}
function resumeLesson(){
 if(route.page!=='stage'||!session||session.completed||lessonStart!==null)return;
 lessonId=route.id;
 lessonStart=performance.now();
 lessonVisibleStart=document.visibilityState==='hidden'?null:lessonStart;
}
function participantCode(){const bytes=new Uint8Array(8);crypto.getRandomValues(bytes);return 'P'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();}
function saveNotes(){const a=document.querySelector('#difficulty'),b=document.querySelector('#adjustment'),v=document.querySelector('#experience');if(a&&b&&v)dispatch({type:'notes',observation:a.value,adjustment:b.value,feedback:Number(v.value)||null});}
function downloadEvidence(format){
 const saved=load(storage,state.mode);
 if(storageWritable && (!saved.consent||saved.participant!==state.participant)){
  notify('A sessão atual não está autorizada para exportação.');return;
 }
 if(format==='csv'&&state.mode==='school')return;
 saveNotes();const data=evidence(state);if(!data)return;const content=format==='csv'?toCSV(data):JSON.stringify(data,null,2),blob=new Blob([content],{type:format==='csv'?'text/csv;charset=utf-8':'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='aprendeinvest-'+data.participant+'.'+format;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}

function render(focus=false,gameUpdate=false){
 route=routeGuard(parseRoute(location.hash));
 const canonical=href(route.page,route.id);if(location.hash!==canonical)history.replaceState(null,'',canonical);
 let body;
 document.documentElement.dataset.experience=state.mode;
 if(route.page==='stage'&&canPlay(state,route.id)){
  if(!session||session.id!==route.id){session=newSession(route.id,state.mode);learn('start-lesson',route.id);}
  resumeLesson();
  body=gameView(state,route.id,session);
 }else{session=null;body=(pages[route.page]||welcome)(state,route.id);}
 if(gameUpdate){
  const main=document.querySelector('#main');
  if(main){
   const existing=main.querySelector('.game-layout'),template=document.createElement('template');
   template.innerHTML=body;
   const incoming=template.content.querySelector('.game-layout');
   if(existing&&incoming){
    const oldPanel=existing.querySelector('.game-panel'),nextPanel=incoming.querySelector('.game-panel');
    if(oldPanel&&nextPanel){
     if(oldPanel.querySelector('[data-step]')?.dataset.step!==nextPanel.querySelector('[data-step]')?.dataset.step)nextPanel.classList.add('step-arriving');
     oldPanel.replaceWith(nextPanel);
     const oldCapi=existing.querySelector('.game-capi'),newCapi=incoming.querySelector('.game-capi');
     if(oldCapi&&newCapi&&oldCapi.innerHTML!==newCapi.innerHTML)oldCapi.innerHTML=newCapi.innerHTML;
     const oldBubble=existing.querySelector('.capi-bubble'),newBubble=incoming.querySelector('.capi-bubble');
     if(oldBubble&&newBubble)oldBubble.textContent=newBubble.textContent;
     return;
    }
   }
   main.innerHTML=body;return;
  }
 }
 app.innerHTML=shell(route.page,state,body);applyMotion();
 if(focus){window.scrollTo(0,0);document.querySelector('#main')?.focus({preventScroll:true});}
 document.title=curriculumFor(state.mode).name+' · '+({experiences:'Escolher experiência',teacher:'Painel do professor',coach:'Nova explicação',reinforce:'Revisão personalizada',welcome:'Novos horizontes',consent:'Antes de começar',assessment:'Avaliação final','teachback-pre':'Explicação inicial','teachback-post':'Explicação final',research:'Modo pesquisa',diagnostic:'Diagnóstico',journey:'Jornada',stage:stages.find(s=>s.id===route.id)?.short,lab:'Laboratório',wallet:'Carteira',progress:'Progresso',glossary:'Glossário',result:'Seu percurso'}[route.page]||'Jornada');
}
function go(page,id){const target=href(page,id);if(location.hash===target){render(true);if(clockStart===null)resumeClock();}else location.hash=target;}
function closeDialog(){if(!overlay.innerHTML)return;overlay.innerHTML='';app.inert=false;document.body.classList.remove('modal-open');if(lastFocus?.isConnected)lastFocus.focus();lastFocus=null;}
function resetDialog(){lastFocus=document.activeElement;overlay.innerHTML='<div class="backdrop"><section class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="reset-title"><h2 id="reset-title">Recomeçar a expedição?</h2><p>As respostas, os tempos, o progresso e os selos desta sessão serão apagados. Arquivos já exportados e dados da versão anterior não serão alterados.</p><button type="button" class="primary" data-action="confirm-reset">Reiniciar</button><button type="button" class="quiet" data-action="cancel-reset">Cancelar</button></section></div>';app.inert=true;document.body.classList.add('modal-open');overlay.querySelector('[data-action="cancel-reset"]').focus();}
const numericOps=new Set(['shares','school-rate','layer','block','allocation','event','answer','sort-select','sort-place']);
function handleGame(button){
 if(!session||route.page!=='stage'||session.completed||!canPlay(state,session.id)||button.disabled)return;
 const op=button.dataset.game,raw=button.dataset.value,value=numericOps.has(op)?Number(raw):raw,old=session;
 const step=currentStep(old);
 session=gameReducer(session,{type:op,value});
 if(session===old)return;
 if(op==='check'&&step.id)learn('attempt',step.id,{value:old.answer});
 if(op==='sort-place'&&old.sortSelected!==null)learn('attempt',sortChecks[old.sortSelected].id,{value});
 if(op==='next'&&step.type==='teach')learn('teach-card',session.id);
 if(session.completed){
  const earned=!state.visited.includes(session.id);
  flushLesson();
  learn('complete-lesson',session.id);
  dispatch({type:'complete',id:session.id,mistakes:session.mistakes,attempts:session.attemptLog});
  if(earned)dispatch({type:'open-coach',region:session.id});
  if(state.coach?.required){go('coach');return;}
  session={...session,earned};
  notify(earned?'Região concluída. Você recebeu 20 XP e um selo.':'Revisão concluída.');
  render(false,true);
  document.querySelector('#main')?.focus({preventScroll:true});
  window.scrollTo(0,0);
  return;
 }
 render(false,true);
 if(op==='next'||op==='retry'){document.querySelector('#main')?.focus({preventScroll:true});window.scrollTo(0,0);return;}
 if(op==='check'){document.querySelector('.game-footer button:not(:disabled)')?.focus({preventScroll:true});return;}
 const candidate=[...document.querySelectorAll('[data-game]')].find(b=>b.dataset.game===op&&b.dataset.value===raw&&!b.disabled);
 (candidate||document.querySelector('.game-footer button:not(:disabled)')||document.querySelector('#main'))?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const coach=e.target.closest('[data-coach]');
 if(coach){
  const op=coach.dataset.coach;
  if(op==='open'&&route.page==='reinforce'){
   dispatch({type:'open-coach',id:coach.dataset.value});
   if(state.coach)go('coach');
  }
  if(route.page==='coach'){
   if(op==='next'){dispatch({type:'coach-next'});render(true);}
   if(op==='answer'){dispatch({type:'coach-answer',value:Number(coach.dataset.value)});render(true);}
   if(op==='close'){
    const required=state.coach?.required;
    dispatch({type:'close-coach'});
    go(required?(state.visited.length===stages.length?'assessment':'stage'):'reinforce',required?nextStage(state).id:null);
   }
  }
  return;
 }
 const rating=e.target.closest('[data-rate]');if(rating){saveNotes();dispatch({type:'rate',phase:rating.dataset.rate,id:rating.dataset.id,value:rating.dataset.value==='true'});render();[...document.querySelectorAll('[data-rate]')].find(b=>b.dataset.rate===rating.dataset.rate&&b.dataset.id===rating.dataset.id&&b.dataset.value===rating.dataset.value)?.focus();return;}
 const assessment=e.target.closest('[data-assess]');if(assessment){
  const op=assessment.dataset.assess,value=assessment.dataset.value;
  if(op==='consent'&&!state.started){dispatch({type:'start',participant:participantCode(),consent:value==='yes',now:Date.now()});go('diagnostic');return;}
  if(op==='choose'&&['diagnostic','assessment'].includes(route.page)){if(!/^[0-3]$/.test(value))return;selectedAnswer=Number(value);render();document.querySelector('[data-assess="choose"][data-value="'+selectedAnswer+'"]')?.focus({preventScroll:true});return;}
  if(op==='answer'&&selectedAnswer!==null&&['diagnostic','assessment'].includes(route.page)){const phase=route.page==='diagnostic'?'pre':'post',q=formsFor(state)[phase].find(q=>!Object.hasOwn(state.answers[phase],q.id));if(!q)return;dispatch({type:'answer',phase,id:q.id,value:selectedAnswer});selectedAnswer=null;if(isComplete(state,phase))go(phase==='pre'?'teachback-pre':'teachback-post');else render(true);return;}
  if((op==='open'||op==='skip-open')&&['teachback-pre','teachback-post'].includes(route.page)){const phase=route.page==='teachback-pre'?'pre':'post',value=op==='skip-open'?'Ainda não sei explicar.':document.querySelector('#teach-text')?.value;if(!value?.trim()){document.querySelector('#teach-error').textContent='Escreva uma explicação ou escolha Ainda não sei explicar.';return;}flushClock();dispatch({type:'open',phase,value,now:Date.now()});go(phase==='pre'?'journey':'result');return;}
  if(op==='notes'){saveNotes();notify('Observações salvas neste navegador.');return;}
  if(op==='export'){downloadEvidence(value);return;}
  if(op==='revoke'){dispatch({type:'revoke'});go('result');return;}
  return;
 }
 const game=e.target.closest('[data-game]');if(game){handleGame(game);return;}
 const button=e.target.closest('[data-action]');if(!button)return;
 switch(button.dataset.action){
 case 'select-mode': {
  const nextMode=curriculumFor(button.dataset.value).id;
  if(route.page!=='experiences')break;
  flushClock();
  mode=nextMode;
  try{storage?.setItem(MODE_KEY,mode);}catch{}
  state=storageWritable?load(storage,mode):(localStates.get(mode)||load(storage,mode));
  session=selectedAnswer=null;
  go('welcome');
  break;
 }
 case 'teacher-clear':
  if(route.page!=='teacher'||!window.confirm('Apagar todos os resultados importados neste navegador?'))break;
  teacherGeneration++;
  teacherSessions=[];
  teacherFeedback=['Resultados importados apagados.'];
  try{storage?.removeItem(TEACHER_KEY);}catch{}
  render(true);
  break;
 case 'motion':motionOff=!motionOff;try{storage?.setItem('aprendeinvest-motion',motionOff?'off':'auto');}catch{}applyMotion();break;
 case 'start':go(state.finishedAt!==null?'result':state.started?'journey':'consent');break;
 
 case 'reset':resetDialog();break;
 case 'revoke-research':dispatch({type:'revoke'});render(true);notify('Autorização de pesquisa retirada.');break;
 case 'cancel-reset':closeDialog();break;
 case 'confirm-reset':flushClock();dispatch({type:'reset'});session=null;selectedAnswer=null;closeDialog();go('welcome');notify('Percurso reiniciado.');break;
 }
});
document.addEventListener('toggle',e=>{
 if(e.target.matches('.teach-recap')&&e.target.open&&route.page==='stage'&&session)learn('recap',session.id);
},true);
document.addEventListener('change',e=>{
 if(e.target.id!=='teacher-files'||route.page!=='teacher')return;
 const all=[...e.target.files],files=all.slice(0,100),generation=teacherGeneration;
 teacherQueue=teacherQueue.then(async()=>{
  if(generation!==teacherGeneration)return;
  const feedback=[];
  if(all.length>files.length)feedback.push('Foram analisados até 100 arquivos deste lote.');
  for(const file of files){
   try{
    if(file.size>FILE_LIMIT)throw new Error('Arquivo acima de 2 MB.');
    const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
    if(generation!==teacherGeneration)return;
    teacherSessions=addSchool(teacherSessions,data);
    feedback.push(file.name+' · sessão importada.');
   }catch(error){
    feedback.push(file.name+' · '+(error instanceof SyntaxError?'JSON inválido.':error.message));
   }
  }
  teacherFeedback=feedback;
  try{storage?.setItem(TEACHER_KEY,JSON.stringify(teacherSessions));}
  catch{teacherFeedback.push('Armazenamento cheio ou indisponível. Os dados ficam só nesta aba.');}
  if(route.page==='teacher'){render();document.querySelector('#teacher-feedback')?.focus();}
 });
});
document.addEventListener('dragstart',e=>{const item=e.target.closest('[data-game="sort-select"]');if(!item||item.disabled||!session)return;e.dataTransfer.setData('text/plain',item.dataset.value);e.dataTransfer.effectAllowed='move';});
document.addEventListener('dragover',e=>{if(e.target.closest('[data-drop]'))e.preventDefault();});
document.addEventListener('drop',e=>{const target=e.target.closest('[data-drop]');if(!target||target.disabled||!session)return;e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(!/^[012]$/.test(raw))return;session=gameReducer(session,{type:'sort-select',value:Number(raw)});handleGame(target);});
document.addEventListener('keydown',e=>{if(!overlay.innerHTML)return;if(e.key==='Escape'){closeDialog();return;}if(e.key==='Tab'){const nodes=[...overlay.querySelectorAll('button')];if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus();}}});
window.addEventListener('storage',e=>{
 if(e.key===TEACHER_KEY && e.newValue===null){
  teacherGeneration++;teacherSessions=[];
  if(route.page==='teacher')render();
 }
 if(e.key!=='aprendeinvest-'+curriculumFor(state.mode).version)return;
 const saved=load(storage,state.mode);
 if(state.started && (saved.participant!==state.participant || (state.consent&&!saved.consent))){
  state=saved;localStates.set(state.mode,state);
  session=selectedAnswer=clockStart=clockKey=lessonStart=lessonVisibleStart=lessonId=null;
  render(true);resumeClock();
 }
});
window.addEventListener('hashchange',()=>{flushClock();closeDialog();const next=parseRoute(location.hash);if(next.page!==route.page||next.id!==route.id){session=null;selectedAnswer=null;}render(true);resumeClock();});
document.addEventListener('visibilitychange',()=>{flushClock();resumeLesson();if(document.visibilityState!=='hidden')resumeClock();});
window.addEventListener('pagehide',flushClock);window.addEventListener('pageshow',()=>{if(clockStart===null)resumeClock();resumeLesson();});
window.setInterval(()=>{if(lessonStart!==null){flushLesson();resumeLesson();}},5000);
render();resumeClock();
