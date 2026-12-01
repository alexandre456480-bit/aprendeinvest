import {globalArt,icon} from '../art.js';
import {money,diversifiedValue} from './content.js';
import {esc} from '../components/ui.js';

export const schoolGuide=()=>'<span class="school-guide" role="img" aria-label="Guia provisório da Lina Escolar"><svg viewBox="0 0 140 120" aria-hidden="true"><ellipse cx="70" cy="101" rx="53" ry="11" fill="#3f2a70" opacity=".2"/><path d="M25 48 69 21 117 46 73 76Z" fill="#f4e6ff"/><path d="m25 48 48 28v23L25 71z" fill="#ab8cdd"/><path d="m73 76 44-30v23L73 99z" fill="#6b4aa3"/><path d="m47 45 24-15 24 13-24 16z" fill="#a87eec"/><path d="m71 39 6 7-6 7-6-7z" fill="#f8d181"/><path d="m31 27 7-11 5 11-5 8zm78 2 5-10 6 10-6 8z" fill="#f8d181"/><path d="M36 65v8m8-3v8m8-3v8" stroke="#f4e6ff" stroke-width="3" stroke-linecap="round"/></svg><small>Guia provisório</small></span>';

const schoolEvents=[
 {name:'Material mais caro',local:-25,global:10},
 {name:'Menos pedidos',local:10,global:-25},
 {name:'Imprevisto nos dois',local:-20,global:-15}
];

export function schoolExperiment(s,step,button){
 const choices=(labels,op,active)=>'<div class="school-controls">'+labels.map(([label,value])=>button(label,op,value,'game-button',false,active(value))).join('')+'</div>';
 const output=(label,value)=>'<div class="school-output" role="status"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong></div>';
 switch(step.type){
 case 'convert':return globalArt('portal')+choices([4,5,6].map(x=>['Dólar a R$ '+x,x]),'school-rate',x=>s.rate===x)+output('Preço do jogo, sem taxas',money(s.rate*20))+'<p>US$ 20 × R$ '+s.rate+' por dólar. Selecione uma cotação para comparar.</p>';
 case 'shares':return '<div class="share-board">'+Array.from({length:10},(_,i)=>button('Fatia '+(i+1),'shares',i+1,'share-tile '+(i<s.shares?'owned':''),false,i<s.shares)).join('')+'</div>'+output('Sua parte da pizza de R$ 40',s.shares*10+'% · '+money(s.shares*4))+'<p>Selecione duas fatias iguais para representar um quinto da pizza.</p>';
 case 'token':return globalArt('token')+choices([['Quadra',0],['Regulamento',1],['Ingresso',2]],'layer',x=>s.layers.includes(x))+
  ['O evento acontece na quadra.','O regulamento explica quem pode entrar.','O ingresso representa o direito de entrar.'].map((x,i)=>s.layers.includes(i)?'<p>'+x+'</p>':'').join('')+
  (s.minted?output('Representação simulada','Ingresso criado'):button('Gerar ingresso fictício','mint','','primary',s.layers.length!==3));
 case 'wallet':return globalArt('vault')+choices([['Eu controlo a chave','self'],['Um serviço controla','service']],'custody',x=>s.custody===x)+
  (s.custody?'<p>'+(s.custody==='self'?'Você guarda a credencial. Perder a chave pode bloquear o acesso.':'O serviço administra o acesso. Você depende das regras e da disponibilidade dele.')+'</p>':'')+
  (s.received?output('Acesso simulado','Passe disponível'):button('Receber passe de teste','receive','','primary',!s.custody));
 case 'records':return '<div class="ledger-track">'+['Emissão','Transferência','Validação'].map((label,i)=>button(label,'block',i,'ledger-block game-button',false,s.blocks.includes(i))).join('')+'</div>'+
  output('Evento selecionado',['Passe registrado para a equipe azul','Passe transferido à equipe roxa','Transferência confirmada no histórico'][s.activeBlock]||'Abra os três eventos')+
  '<p>O histórico descreve o evento. A condição da quadra precisa ser verificada fora dele.</p>';
 case 'risk-demo':{
  const labels=['R$ 93,50','R$ 108,00','Nenhum comprador hoje'];
  const shown=s.revealed.includes(s.index);
  return globalArt(step.scenario===2?'vault':'shield')+(shown?output('O que aconteceu?',labels[step.scenario])+'<p>'+esc(step.explanation)+'</p>':button('Mostrar o que acontece','reveal','','primary'));
 }
 case 'diversify':{
  const event=schoolEvents[s.activeEvent],total=diversifiedValue(s.allocation,event)/10;
  return choices([0,25,50,75,100].map(x=>[x+'% no plano B',x]),'allocation',x=>s.allocation===x)+
   choices(schoolEvents.map((x,i)=>[x.name,i]),'event',x=>s.activeEvent===x)+
   output('Resultado dos dois planos',money(total)+' de R$ 100')+
   '<meter aria-label="Valor após o imprevisto, escala de zero a cento e vinte reais" min="0" max="120" value="'+total+'">'+total+'</meter><p>Explore os três imprevistos. Se ambos os planos piorarem, distribuir recursos ainda pode resultar em perda.</p>';
 }
 default:return '';
 }
}
