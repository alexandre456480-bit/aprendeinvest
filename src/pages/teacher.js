import {globalArt} from '../art.js';
import {esc,link,title} from '../components/ui.js';
import {formatTime} from '../core/learning-engine.js';
import {aggregateSchool} from '../core/teacher.js';
import {concepts} from '../data/assessments.js';
import {lessonFor} from '../data/school-adaptive.js';
import {schoolNames} from '../data/school.js';

const decimal=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
const bar=(label,value,total)=>'<div class="teacher-bar"><span>'+esc(label)+'</span><meter min="0" max="'+total+'" value="'+value+'" aria-label="'+esc(label)+'">'+value+'</meter><b>'+decimal(value)+'</b></div>';

export function teacherView(sessions,feedback){
 const data=aggregateSchool(sessions);
 const header='<div class="teacher-header">'+title('LINA ESCOLAR','Painel do professor','Analise os resultados da turma a partir de arquivos autorizados.')+globalArt('ledger')+'</div>';
 const input='<section class="panel teacher-import"><label for="teacher-files">Importar resultados JSON</label><input id="teacher-files" type="file" accept=".json,application/json" multiple><p>Use arquivos da Lina Escolar v1. A análise acontece neste navegador.</p><div role="status" tabindex="-1" id="teacher-feedback">'+feedback.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div>'+
  (data?'<button class="quiet" type="button" data-action="teacher-clear">Limpar dados importados</button>':'')+'</section>';
 if(!data)return '<section class="teacher-page">'+header+input+'<section class="teacher-empty">'+globalArt('seed')+'<div><h2>Ainda não há sessões importadas</h2><p>Ao importar resultados válidos, você verá as médias da turma e as dificuldades que apareceram na prática.</p></div></section>'+link('Voltar às experiências','experiences',null,'quiet','left')+'</section>';
 return '<section class="teacher-page">'+header+input+'<div class="teacher-kpis">'+[
  ['Sessões válidas',data.n],['Média inicial',decimal(data.pre)+' / 5'],['Média final',decimal(data.post)+' / 5'],['Evolução',(data.delta>0?'+':'')+decimal(data.delta)+' pp']
 ].map(([label,value])=>'<div class="panel"><span>'+label+'</span><strong>'+value+'</strong></div>').join('')+'</div>'+
 '<div class="teacher-columns"><section class="panel"><h2>Acertos por conceito</h2>'+data.concepts.map(c=>'<div class="teacher-concept"><h3>'+esc(concepts.find(([id])=>id===c.id)[1])+'</h3>'+
  bar('Antes',c.pre,data.n)+bar('Depois',c.post,data.n)+(c.post<data.n?'<small>Vale retomar em sala.</small>':'')+'</div>').join('')+'</section>'+
 '<section class="panel"><h2>Tempo de conclusão</h2><p>Média de '+formatTime(Math.round(data.meanTime))+' incluindo pausas.</p>'+data.bins.map(x=>bar(x.label,x.count,data.n)).join('')+
 '<h2>Intervenções</h2><p>'+data.intervention.opened+' explicações abertas, '+data.intervention.required+' obrigatórias.</p><p>'+data.intervention.correct+' acertos em novas situações · '+data.intervention.incorrect+' verificações a reforçar · '+(data.intervention.opened-data.intervention.correct-data.intervention.incorrect)+' sem verificação.</p></section></div>'+
 '<section class="panel"><h2>Métricas por lição</h2><div class="teacher-lessons">'+data.lessons.map(l=>'<div><h3>'+esc(schoolNames[l.id])+'</h3><p>'+l.attempts+' tentativas · '+l.firstCorrect+'/'+l.firstTotal+' acertos de primeira · '+l.consultations+' consultas · '+l.started+'/'+l.completed+' inícios/conclusões</p><p>'+l.transferCorrect+'/'+l.transferTotal+' acertos em outro contexto · '+l.persistent+' sinais de reforço persistentes</p><small>Médias: '+formatTime(Math.round(l.elapsed/1000/data.n))+' na lição · '+formatTime(Math.round(l.visible/1000/data.n))+' com página visível</small></div>').join('')+'</div></section>'+
 '<section class="panel"><h2>Hipóteses para discutir em sala</h2>'+(data.hypotheses.length?data.hypotheses.map(h=>'<details class="teacher-hypothesis"><summary>'+esc(h.hypothesis)+' · '+h.count+'/'+data.n+' sessões</summary><p><b>'+esc(h.title)+'</b> '+esc(lessonFor(h.id,'school').analogy)+'</p><p>'+esc(h.application)+'</p></details>').join(''):'<p>Nenhum erro mapeado nas práticas importadas.</p>')+
 '<small>As escolhas sugerem hipóteses. Acertos e tempos não demonstram, isoladamente, domínio ou atenção.</small></section>'+link('Voltar às experiências','experiences',null,'quiet','left')+'</section>';
}
