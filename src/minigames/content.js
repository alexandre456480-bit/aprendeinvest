// All values are fictional. Practice questions are not the pre/post assessment.
import {teaching} from '../data/teaching.js';
import {practiceChecks} from '../data/adaptive.js';
import {schoolNames,schoolPractice,schoolScenarios,schoolTeaching} from '../data/school.js';

const experiments={
 frontiers:[{type:'convert',title:'Atravesse o portal',hint:'Converta R$ 1.000 no câmbio fictício de R$ 5 por dólar.'}],
 shares:[{type:'shares',title:'Monte sua participação',hint:'O patrimônio fictício tem 10 cotas de US$ 100. Selecione 2 para usar seus US$ 200.'}],
 tokens:[{type:'token',title:'Ligue o Token Lab',hint:'Inspecione ativo, documentos e representação digital.'}],
 wallet:[{type:'wallet',title:'Receba seus tokens fictícios',hint:'Escolha a forma de acesso e observe quem controla as credenciais.'}],
 records:[{type:'records',title:'Investigue a movimentação',hint:'Abra os três registros fictícios e confira o caminho dos tokens.'}],
 risk:[{type:'diversify',title:'Distribua, depois compare',hint:'Distribua R$ 1.000 e explore os três eventos fictícios.'}],
 final:[{type:'sort',title:'Separe as três camadas',hint:'Selecione uma peça e seu destino, ou arraste a peça.'}]
};
const schoolFeedback={
 'money-switch':'US$ 20 × R$ 5 = R$ 100. A conversão muda a unidade.',
 'share-right':'2 ÷ 10 = 20%. Os direitos de uma cota vêm das regras do investimento.',
 'token-right':'O registro representa o direito. Preço, existência do ativo e saída exigem outras verificações.',
 'private-key':'A chave pode autorizar ações. Proteja a credencial e confira o canal.',
 'record-proof':'O histórico mostra a transferência. Ele não verifica a condição da quadra.',
 'risk-plan':'O preço anterior pode ter mudado. Confira o valor disponível e quando ele poderá ser usado.'
};
const schoolHints={
 frontiers:'Altere a cotação. O preço continua em US$ 20.',
 shares:'Selecione fatias para visualizar a proporção.',
 tokens:'Inspecione o local, a regra e a representação antes de gerar o passe.',
 wallet:'Compare as duas formas de controlar o acesso.',
 records:'Abra os três eventos do torneio.',
 risk:'Distribua R$ 100 fictícios entre dois planos e explore os imprevistos.',
 final:'Organize o regulamento, o passe e o histórico do torneio.'
};
// Guided examples replace the three risk quizzes. The final region consolidates the guide.
const scenarios=[
 {type:'risk-demo',scenario:0,title:'O ativo subiu, mas o dólar caiu',hint:'Começamos com US$ 200, ou R$ 1.000. O investimento sobe 10%, e o dólar cai de R$ 5 para R$ 4,25.',explanation:'US$ 220 × R$ 4,25 = R$ 935. Mesmo com o investimento valorizado em dólares, você perdeu R$ 65 em reais.'},
 {type:'risk-demo',scenario:1,title:'O ativo caiu, mas o dólar subiu',hint:'Começamos de novo com US$ 200. O investimento cai 10%, e o dólar sobe de R$ 5 para R$ 6.',explanation:'US$ 180 × R$ 6 = R$ 1.080. Neste exemplo, o dólar compensou a queda do investimento. Não é garantia de que sempre será assim.'},
 {type:'risk-demo',scenario:2,title:'Você precisa do dinheiro hoje',hint:'Sua cota tem valor estimado de R$ 1.000. Porém, não há comprador nem resgate disponível neste momento.',explanation:'Você pode precisar esperar ou aceitar um preço menor, se surgir um comprador. Confira as regras de saída antes de investir.'}
];
function buildGames(school){
 const curriculum=school?schoolTeaching:teaching;
 return Object.fromEntries(Object.entries(experiments).map(([id,activities])=>{
  const checks=Object.entries(practiceChecks).filter(([,check])=>check.region===id)
   .map(([key,check])=>({type:'question',id:key,...check,...(school?{...schoolPractice[key],why:schoolFeedback[key]}:{})}));
  const demos=id==='risk'?(school?schoolScenarios:scenarios):[];
  const selected=school?activities.map(activity=>({...activity,title:schoolNames[id],hint:schoolHints[id]})):activities;
  return [id,{steps:[...curriculum[id],...demos,...selected,...checks]}];
 }));
}
export const games=buildGames(false);
export const schoolGames=buildGames(true);
export const gamesFor=mode=>mode==='school'?schoolGames:games;
export const layers=[{name:'Ativo',text:'Aquilo em que você investe, por exemplo um fundo ligado a imóveis.',icon:'layers'},{name:'Documentos',text:'Dizem o que você comprou, quem é responsável e como pode sair.',icon:'book'},{name:'Token',text:'Representa digitalmente o direito descrito nos documentos. Não cria lucro.',icon:'cube'}];
export const blocks=[{name:'Emissão',text:'Emissor fictício cria 2 tokens representando 2 cotas.',detail:'Emissor → 2 tokens',icon:'cube'},{name:'Transferência',text:'Os 2 tokens são transferidos do emissor para a carteira fictícia de Capi.',detail:'Emissor → Capi · 2 tokens',icon:'arrow'},{name:'Confirmação',text:'A movimentação é registrada. O registro não prova a existência do ativo fora da rede.',detail:'Registro simulado · confirmado',icon:'check'}];
export const events=[{name:'Crise no Brasil',local:-25,global:10},{name:'Crise no exterior',local:10,global:-25},{name:'Queda nos dois',local:-20,global:-15}];
export const riskValues=[{asset:10,fx:-15},{asset:-10,fx:20},{asset:0,fx:0}];
export const money=(value,currency='BRL')=>value.toLocaleString('pt-BR',{style:'currency',currency});
export const riskValue=(asset,fx)=>Math.round(1000*(1+asset/100)*(1+fx/100)*100)/100;
export const diversifiedValue=(allocation,event)=>Math.round(1000*((1-allocation/100)*(1+event.local/100)+allocation/100*(1+event.global/100))*100)/100;

export const sortItems=[{label:'Direito de participação',target:1},{label:'Representação digital',target:2},{label:'Movimentação confirmada',target:0}];
export const sortTargets=['Registro','Documentos','Token'];
