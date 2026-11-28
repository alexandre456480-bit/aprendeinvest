import {stages} from './worlds.js';
import {load,persist,reducer,nextStage} from './core/state.js';
import {parseRoute,href} from './core/navigation.js';
import {shell,welcome,diagnostic,journey,stage,laboratory,wallet,progressPage,glossaryPage,result} from './pages/views.js';
const app=document.querySelector('#app'),overlay=document.querySelector('#overlay'),announce=document.querySelector('#announce');
let storage;try{storage=window.localStorage;}catch{storage=null;}
let state=load(storage),route=parseRoute(location.hash),lastFocus=null;
const notify=message=>{announce.textContent=message;};
function dispatch(event){state=reducer(state,event);if(!persist(storage,state))notify('Progresso disponível nesta sessão; armazenamento local indisponível.');}
const pages={welcome,diagnostic,journey,stage,lab:laboratory,wallet,progress:progressPage,glossary:glossaryPage,result};
function render(focus=false){
 route=parseRoute(location.hash);
 const view=pages[route.page]||welcome;
 app.innerHTML=shell(route.page,state,view(state,route.id));
 if(focus){window.scrollTo(0,0);document.querySelector('#main')?.focus({preventScroll:true});}
 document.title='AprendeInvest Global · '+({welcome:'Novos horizontes',diagnostic:'Diagnóstico',journey:'Jornada',stage:stages.find(s=>s.id===route.id)?.short,lab:'Laboratório',wallet:'Carteira',progress:'Progresso',glossary:'Glossário',result:'Seu percurso'}[route.page]||'Jornada');
}
function go(page,id){const target=href(page,id);if(location.hash===target)render(true);else location.hash=target;}
function closeDialog(){if(!overlay.innerHTML)return;overlay.innerHTML='';app.inert=false;document.body.classList.remove('modal-open');if(lastFocus?.isConnected)lastFocus.focus();lastFocus=null;}
function resetDialog(){lastFocus=document.activeElement;overlay.innerHTML='<div class="backdrop"><section class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="reset-title"><h2 id="reset-title">Recomeçar a expedição?</h2><p>As regiões exploradas neste dispositivo serão apagadas.</p><button type="button" class="primary" data-action="confirm-reset">Reiniciar</button><button type="button" class="quiet" data-action="cancel-reset">Cancelar</button></section></div>';app.inert=true;document.body.classList.add('modal-open');overlay.querySelector('[data-action="cancel-reset"]').focus();}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-action]');if(!button)return;
 switch(button.dataset.action){
 case 'start':dispatch({type:'start'});go(state.diagnosticSeen?'journey':'diagnostic');break;
 case 'diagnostic':dispatch({type:'diagnostic'});go('journey');break;
 case 'visit':{const i=stages.findIndex(s=>s.id===button.dataset.id);if(i<0)return;dispatch({type:'visit',id:stages[i].id});notify('Região marcada como explorada.');go(i===stages.length-1?'result':'stage',stages[i+1]?.id);break;}
 case 'reset':resetDialog();break;
 case 'cancel-reset':closeDialog();break;
 case 'confirm-reset':dispatch({type:'reset'});closeDialog();go('welcome');notify('Percurso reiniciado.');break;
 }
});
document.addEventListener('keydown',e=>{if(!overlay.innerHTML)return;if(e.key==='Escape'){closeDialog();return;}if(e.key==='Tab'){const nodes=[...overlay.querySelectorAll('button')];if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===nodes.at(-1)){e.preventDefault();nodes[0].focus();}}});
window.addEventListener('hashchange',()=>{closeDialog();render(true);});
render();
