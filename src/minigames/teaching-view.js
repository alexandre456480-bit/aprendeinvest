import {icon,globalArt} from '../art.js';
import {esc} from '../components/ui.js';
import {schoolTeaching} from '../data/school.js';
import {teaching} from '../data/teaching.js';
const art=(key)=>'<div class="teach-art">'+globalArt(key)+'</div>';
const tile=(key,label,desc)=>'<div class="teach-tile">'+icon(key)+'<b>'+esc(label)+'</b><small>'+esc(desc)+'</small></div>';
const diagram=(key)=>{
 switch(key){
 case 'exchange':return '<div class="teach-diagram exchange-diagram">'+tile('coins','R$ 1.000','Antes da troca')+'<div class="teach-connector">'+icon('arrow')+'<small>R$ 5 por US$ 1</small></div>'+tile('globe','US$ 200','Depois da troca')+'</div>';
 case 'pizza':return '<div class="teach-pizza"><svg viewBox="0 0 180 165" aria-hidden="true" focusable="false"><ellipse cx="90" cy="150" rx="66" ry="8" fill="#855122" opacity=".12"/><circle cx="90" cy="75" r="65" fill="#ba8544"/><circle cx="90" cy="70" r="65" fill="#eab967"/><circle cx="90" cy="70" r="57" fill="#f7d58d"/>'+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,b=a+Math.PI/5;return '<path d="M90 70L'+(90+55*Math.cos(a))+' '+(70+55*Math.sin(a))+' A55 55 0 0 1 '+(90+55*Math.cos(b))+' '+(70+55*Math.sin(b))+' Z" fill="'+(i<2?'#50b57e':'#f9dc9e')+'" stroke="#fff5d8" stroke-width="2"/>';}).join('')+'</svg><div><b>2 de 10 partes</b><small>20% neste exemplo de partes iguais</small></div></div>';
 case 'ticket':return '<div class="teach-diagram ticket-diagram"><div class="ticket-stage"><span class="ticket-stage-lights"></span>'+icon('star')+'<b>O SHOW</b><small>O evento de verdade</small></div><div class="teach-connector">'+icon('arrow')+'<small>Representa</small></div><div class="ticket-pass"><div class="ticket-qr" aria-hidden="true">'+Array.from({length:25},(_,i)=>'<i class="'+([0,1,2,4,5,7,9,10,11,12,14,16,18,20,22,23,24].includes(i)?'dark':'')+'"></i>').join('')+'</div><b>INGRESSO DIGITAL</b><small>Seu direito de entrar</small></div></div>';
 case 'layers':return '<div class="teach-layer-stack">'+tile('layers','Patrimônio','O investimento de verdade')+tile('book','Documentos','O que você tem direito de receber')+tile('cube','Token','A representação digital do direito')+'</div>';
 case 'key':return '<div class="teach-diagram key-diagram">'+tile('shield','Chave','Permite entrar')+'<div class="teach-connector">'+icon('arrow')+'</div>'+tile('wallet','Carteira','Permite acessar tokens')+'</div>';
 case 'receipt':return '<div class="teach-diagram receipt-diagram">'+tile('book','Comprovante','Mostra uma movimentação')+'<div class="teach-connector"><b>≠</b></div>'+tile('shield','Garantia','Não prova qualidade ou segurança')+'</div>';
 case 'liquidity':return '<div class="teach-diagram liquidity-diagram">'+tile('coins','R$ 1.000','Valor estimado')+'<div class="teach-connector"><b>≠</b></div>'+tile('lock','Dinheiro agora','Pode não haver comprador')+'</div>';
 case 'map':return '<div class="teach-layer-stack">'+tile('book','Entenda','Quais são os direitos?')+tile('shield','Verifique','Quem é responsável?')+tile('clock','Planeje','Quando pode precisar do dinheiro?')+'</div>';
 default:return art(key);
 }
};
export function teachingView(step){
 return '<div class="teach-card"><p class="teach-lead">'+esc(step.lead)+'</p><div class="teach-visual">'+diagram(step.visual)+'</div><div class="teach-parts">'+step.parts.map(([label,body])=>'<div><h2>'+esc(label)+'</h2><p>'+esc(body)+'</p></div>').join('')+'</div><div class="teach-remember">'+icon('spark')+'<div><small>GUARDE ISSO</small><p>'+esc(step.remember)+'</p></div></div></div>';
}
export function teachingRecap(id,mode){
 return '<details class="teach-recap"><summary>'+icon('book')+' Rever o que aprendi</summary>'+(mode==='school'?schoolTeaching:teaching)[id].map(c=>'<div><h3>'+esc(c.title)+'</h3><p>'+esc(c.lead)+'</p>'+c.parts.map(([a,b])=>'<p><b>'+esc(a)+':</b> '+esc(b)+'</p>').join('')+'<p class="recap-remember">'+esc(c.remember)+'</p></div>').join('')+'</details>';
}
