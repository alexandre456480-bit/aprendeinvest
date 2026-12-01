import {icon,globalArt,mascot} from '../art.js';
import {schoolGuide} from '../minigames/school-view.js';

export function entryView(){
 return '<section class="experience-entry"><div class="entry-title"><span class="entry-mark">'+icon('leaf')+'</span><h1>Aprende<span>Invest.</span></h1><p>Escolha como explorar investimentos, tecnologia e riscos.</p></div><div class="experience-grid">'+
  '<article class="experience-card experience-global"><div class="experience-art">'+globalArt('world')+mascot()+'</div><h2>AprendeInvest Global</h2><p>Uma expedição pelo câmbio, pelas cotas e pelos investimentos internacionais.</p><button class="primary" data-action="select-mode" data-value="global">Entrar no Global '+icon('arrow')+'</button></article>'+
  '<article class="experience-card experience-school"><div class="experience-art">'+globalArt('portal')+schoolGuide()+'</div><h2>Lina Escolar</h2><p>Descubra como jogos, ingressos e projetos da turma ajudam a entender finanças.</p><button class="primary" data-action="select-mode" data-value="school">Entrar na Lina Escolar '+icon('arrow')+'</button></article></div>'+
  '<a class="quiet entry-teacher" href="#/teacher">'+icon('book')+' Painel do professor</a></section>';
}

export function schoolWelcome(state){
 return '<section class="school-welcome panel"><div>'+schoolGuide()+'</div><div><span class="eyebrow">LINA ESCOLAR</span><h1>Decisões que valem a pena entender.</h1><p>Teste preços na loja de jogos, monte a pizza da turma e explore o que um ingresso digital representa.</p><button class="primary" data-action="start">'+(state.finishedAt!==null?'Ver meu resultado':state.started?'Continuar minhas missões':'Começar minhas missões')+' '+icon('arrow')+'</button></div></section>';
}
