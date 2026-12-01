import {globalArt,icon,mascot} from '../art.js';
import {action,esc,link,meter,title} from '../components/ui.js';
import {knowledge,lessonMetrics,statusLabels} from '../core/adaptive.js';
import {formatTime,report} from '../core/learning-engine.js';
import {competencies,checks,interventions} from '../data/adaptive.js';
import {lessonFor} from '../data/school-adaptive.js';
import {schoolNames} from '../data/school.js';
import {schoolGuide} from '../minigames/school-view.js';
import {stages} from '../worlds.js';

const name=(state,stage)=>state.mode==='school'?schoolNames[stage.id]:stage.name;
const time=ms=>formatTime(Math.round(ms/1000));
const coachBtn=(label,op,value='',cls='primary')=>'<button type="button" class="'+cls+'" data-coach="'+op+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';

export function knowledgeView(state){
 const map=knowledge(state.learning,report(state).concepts);
 const entries=Object.entries(competencies);
 const demonstrated=Object.values(map).filter(s=>s.status==='demonstrated').length;
 const needs=Object.values(map).filter(s=>['difficulty','reinforce','review'].includes(s.status)).length;
 const learning=Object.values(map).filter(s=>s.status==='learning').length;
 const history=(state.learning.events||[]).filter(e=>e.type==='teach'||e.type==='transfer');
 const finalSkills=new Set(Object.values(checks).filter(c=>c.region==='final').flatMap(c=>c.skills));
 return '<section class="knowledge" aria-labelledby="knowledge-title"><div class="page-title"><h2 id="knowledge-title">Meu conhecimento</h2><p>Veja o que você já conseguiu aplicar e escolha o que quer reforçar.</p></div>'+
  '<div class="knowledge-hero panel"><div>'+globalArt('seed')+'</div><div><h3>'+demonstrated+' de '+entries.length+' competências demonstradas</h3>'+
  meter(Math.round(demonstrated/entries.length*100),'Proporção de competências com duas evidências')+
  '<p>'+learning+' em aprendizado · '+needs+' para revisar</p><small>Para demonstrar uma competência, aplique a ideia corretamente em pelo menos dois contextos e resolva as dificuldades identificadas.</small></div></div>'+
  '<div class="knowledge-regions">'+stages.map(stage=>{
   const relevant=entries.filter(([id,s])=>s.region===stage.id||stage.id==='final'&&finalSkills.has(id));
   const m=lessonMetrics(state.learning,stage.id);
   return '<details class="panel knowledge-region"><summary><span>'+globalArt(stage.scene)+'</span><div><strong>'+esc(name(state,stage))+'</strong><small>'+relevant.filter(([id])=>map[id].status==='demonstrated').length+' de '+relevant.length+' demonstradas · '+(state.visited.includes(stage.id)?'Região concluída':m.started?'Em andamento':'Ainda não iniciada')+'</small></div></summary>'+
    '<div class="lesson-metrics"><span><b>'+m.firstCorrect+'/'+m.firstTotal+'</b> acertos de primeira</span><span><b>'+m.attempts+'</b> tentativas</span><span><b>'+m.transferCorrect+'/'+m.transferTotal+'</b> acertos após explicação</span>'+
    '<span><b>'+time(m.elapsed)+'</b> na lição</span><span><b>'+time(m.visible)+'</b> com página visível</span>'+
    '<span><b>'+m.studied+'</b> blocos visitados</span><span><b>'+m.consultations+'</b> consultas</span><span><b>'+m.started+'/'+m.completed+'</b> inícios/conclusões</span></div>'+
    '<ul class="skill-list">'+relevant.map(([id,skill])=>{
     const data=map[id];
     return '<li><div><b>'+esc(skill.label)+'</b><small>'+esc(skill.objective)+'</small></div><span class="skill-status '+data.status+'">'+statusLabels[data.status]+'</span></li>';
    }).join('')+'</ul></details>';
  }).join('')+'</div>'+
  '<section class="panel"><h2>Explicações alternativas</h2>'+(history.length?'<ol class="adapt-history">'+history.map(e=>{
   const lesson=interventions[e.id];
   return '<li><b>'+esc(lesson.title)+'</b><span>'+(e.type==='teach'?'Explicação aberta':e.value===lesson.correct?'Acertou em outra situação':'Vale reforçar')+'</span></li>';
  }).join('')+'</ol>':'<p>Suas explicações aparecerão aqui conforme você pratica.</p>')+'</section>'+
  link('Abrir trilha de revisão','reinforce',null,'primary','arrow')+'</section>';
}

export function reinforceView(state){
 const map=knowledge(state.learning,report(state).concepts);
 const list=Object.values(interventions).filter(l=>state.visited.includes(competencies[l.skill].region)||map[l.skill].hypotheses[l.id]?.count);
 const priority=l=>{const skill=map[l.skill];return ['difficulty','review','reinforce'].includes(skill.hypotheses[l.id]?.status)?0:skill.assessmentNeedsReview?1:2;};
 list.sort((a,b)=>priority(a)-priority(b));
 return title('','Minha trilha de revisão','Explore uma explicação e aplique a ideia em uma situação diferente.')+
  (state.coach&&state.coach.step!=='result'?link('Retomar explicação aberta','coach',null,'primary','arrow'):'')+
  (!list.length?'<section class="panel"><h2>Sua trilha vai crescer com você</h2><p>Os reforços aparecem após suas primeiras práticas.</p>'+link('Voltar à jornada','journey',null,'primary','arrow')+'</section>':'<div class="review-grid">'+list.map(l=>
   '<article class="panel"><span class="skill-status '+(priority(l)<2?'difficulty':'learning')+'">'+(priority(l)<2?'Reforço sugerido':'Prática opcional')+'</span><h2>'+esc(competencies[l.skill].label)+'</h2><p>'+esc(l.title)+'</p>'+coachBtn('Explorar explicação','open',l.id,'quiet')+'</article>'
  ).join('')+'</div>');
}

function diagram(stage,lesson){
 return '<div class="coach-diagram"><div>'+globalArt(stage.scene)+'<b>'+esc(lesson.before)+'</b></div><span aria-hidden="true">'+icon('arrow')+'</span><div>'+globalArt('seed')+'<b>'+esc(lesson.after)+'</b></div></div>';
}

export function coachView(state){
 const coach=state.coach,lesson=lessonFor(coach.id,state.mode),skill=competencies[lesson.skill],region=stages.find(s=>s.id===skill.region);
 const guide=state.mode==='school'?schoolGuide():mascot();
 const header='<div class="coach-heading"><div>'+guide+'</div><div><span class="eyebrow">'+esc(skill.label)+'</span><h1>'+esc(lesson.title)+'</h1></div></div>';
 let body;
 if(coach.step==='explain')body='<p class="teach-lead">Vamos olhar por outro ângulo.</p><p>'+esc(lesson.analogy)+'</p>'+coachBtn('Ver a demonstração','next');
 if(coach.step==='demo')body=diagram(region,lesson)+'<p>'+esc(lesson.principle)+'</p><details><summary>Onde a comparação termina</summary><p>'+esc(lesson.limit)+'</p></details><p>'+esc(lesson.application)+'</p>'+
  '<div class="teach-remember">'+icon('spark')+'<p>'+esc(lesson.takeaway)+'</p></div>'+coachBtn('Aplicar em outra situação','next');
 if(coach.step==='check')body='<p class="teach-lead">'+esc(lesson.prompt)+'</p><div class="assessment-options">'+lesson.options.map((option,i)=>coachBtn(option,'answer',String(i),'assessment-option')).join('')+'</div>'+
  '<details><summary>Consultar a explicação</summary><p>'+esc(lesson.principle)+'</p></details>';
 if(coach.step==='result'){
  const correct=coach.answer===lesson.correct;
  body='<div class="game-feedback '+(correct?'good':'bad')+'"><h2>'+(correct?'Você aplicou a ideia em outro contexto':'Este conceito fica na sua trilha de reforço')+'</h2><p>'+esc(lesson.options[lesson.correct])+'</p><p>'+esc(lesson.principle)+'</p></div>'+coachBtn(coach.required?'Continuar jornada':'Voltar à revisão','close');
 }
 const pause=coach.required||coach.step==='result'?'':link('Pausar revisão','reinforce',null,'quiet','left');
 return '<section class="assessment-card coach-card">'+header+body+pause+'</section>';
}
