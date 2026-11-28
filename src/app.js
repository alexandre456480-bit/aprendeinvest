import {stages} from './worlds.js';
import {load,persist,reducer,nextStage,canPlay} from './core/state.js';
import {parseRoute,href} from './core/navigation.js';
import {shell,welcome,diagnostic,journey,stage,laboratory,wallet,progressPage,glossaryPage,result} from './pages/views.js';
import {newSession,gameReducer} from './minigames/engine.js';
import {gameView} from './minigames/view.js';
const app=document.querySelector('#app'),overlay=document.querySelector('#overlay'),announce=document.querySelector('#announce');
let storage;try{storage=window.localStorage;}catch{storage=null;}
let state=load(storage),route=parseRoute(location.hash),lastFocus=null,session=null;
const notify=message=>{announce.textContent=message;};
function dispatch(event){state=reducer(state,event);if(!persist(storage,state))notify('Progresso disponível nesta sessão; armazenamento local indisponível.');}
const pages={welcome,diagnostic,journey,stage,lab:laboratory,wallet,progress:progressPage,glossary:glossaryPage,result};
function render(focus=false,gameUpdate=false){
 route=parseRoute(location.hash);
 let body;
 if(route.page==='stage'&&canPlay(state,route.id)){
  if(!session||session.id!==route.id)session=newSession(route.id);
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
 app.innerHTML=shell(route.page,state,body);
 if(focus){window.scrollTo(0,0);document.querySelector('#main')?.focus({preventScroll:true});}
 document.title='AprendeInvest Global · '+({welcome:'Novos horizontes',diagnostic:'Diagnóstico',journey:'Jornada',stage:stages.find(s=>s.id===route.id)?.short,lab:'Laboratório',wallet:'Carteira',progress:'Progresso',glossary:'Glossário',result:'Seu percurso'}[route.page]||'Jornada');
}
function go(page,id){const target=href(page,id);if(location.hash===target)render(true);else location.hash=target;}
function closeDialog(){if(!overlay.innerHTML)return;overlay.innerHTML='';app.inert=false;document.body.classList.remove('modal-open');if(lastFocus?.isConnected)lastFocus.focus();lastFocus=null;}
function resetDialog(){lastFocus=document.activeElement;overlay.innerHTML='<div class="backdrop"><section class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="reset-title"><h2 id="reset-title">Recomeçar a expedição?</h2><p>O progresso e os selos deste dispositivo serão apagados. Dados da versão anterior não serão alterados.</p><button type="button" class="primary" data-action="confirm-reset">Reiniciar</button><button type="button" class="quiet" data-action="cancel-reset">Cancelar</button></section></div>';app.inert=true;document.body.classList.add('modal-open');overlay.querySelector('[data-action="cancel-reset"]').focus();}
const numericOps=new Set(['shares','layer','block','allocation','event','answer','sort-select','sort-place']);
function handleGame(button){
 if(!session||route.page!=='stage'||session.completed||!canPlay(state,session.id)||button.disabled)return;
 const op=button.dataset.game,raw=button.dataset.value,value=numericOps.has(op)?Number(raw):raw,old=session;
 session=gameReducer(session,{type:op,value});
 if(session===old)return;
 if(session.completed){const earned=!state.visited.includes(session.id);dispatch({type:'complete',id:session.id});session={...session,earned};notify(earned?'Região concluída. Você recebeu 20 XP e um selo.':'Revisão concluída.');render(false,true);document.querySelector('#main')?.focus({preventScroll:true});window.scrollTo(0,0);return;}
 render(false,true);
 if(op==='next'||op==='retry'){document.querySelector('#main')?.focus({preventScroll:true});window.scrollTo(0,0);return;}
 if(op==='check'){document.querySelector('.game-footer button:not(:disabled)')?.focus({preventScroll:true});return;}
 const candidate=[...document.querySelectorAll('[data-game]')].find(b=>b.dataset.game===op&&b.dataset.value===raw&&!b.disabled);
 (candidate||document.querySelector('.game-footer button:not(:disabled)')||document.querySelector('#main'))?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const game=e.target.closest('[data-game]');if(game){handleGame(game);return;}
 const button=e.target.closest('[data-action]');if(!button)return;
 switch(button.dataset.action){
 case 'start':dispatch({type:'start'});go(state.diagnosticSeen?'journey':'diagnostic');break;
 case 'diagnostic':dispatch({type:'diagnostic'});go('journey');break;
 case 'reset':resetDialog();break;
 case 'cancel-reset':closeDialog();break;
 case 'confirm-reset':dispatch({type:'reset'});session=null;closeDialog();go('welcome');notify('Percurso reiniciado.');break;
 }
});
document.addEventListener('dragstart',e=>{const item=e.target.closest('[data-game="sort-select"]');if(!item||item.disabled||!session)return;e.dataTransfer.setData('text/plain',item.dataset.value);e.dataTransfer.effectAllowed='move';});
document.addEventListener('dragover',e=>{if(e.target.closest('[data-drop]'))e.preventDefault();});
document.addEventListener('drop',e=>{const target=e.target.closest('[data-drop]');if(!target||target.disabled||!session)return;e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(!/^[012]$/.test(raw))return;session=gameReducer(session,{type:'sort-select',value:Number(raw)});handleGame(target);});
document.addEventListener('keydown',e=>{if(!overlay.innerHTML)return;if(e.key==='Escape'){closeDialog();return;}if(e.key==='Tab'){const nodes=[...overlay.querySelectorAll('button')];if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus();}}});
window.addEventListener('hashchange',()=>{closeDialog();const next=parseRoute(location.hash);if(next.page!==route.page||next.id!==route.id)session=null;render(true);});
render();
