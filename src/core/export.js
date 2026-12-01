import {report,elapsedSeconds,activeSeconds,reviewScore} from './learning-engine.js';
import {curriculumFor,formsFor} from '../data/curriculum.js';
export function evidence(state){
 if(!state.consent||!state.finishedAt)return null;
 const common={schema:'aprendeinvest-evidence-v3',mode:state.mode,curriculum:curriculumFor(state.mode).version,participant:state.participant,consent:true,completed:true,elapsedSeconds:elapsedSeconds(state),activeSeconds:activeSeconds(state),stageSeconds:Object.fromEntries(Object.entries(state.timings).map(([k,v])=>[k,Math.round(v/1000)])),scores:report(state),answers:Object.fromEntries(['pre','post'].map(phase=>[phase,formsFor(state)[phase].map(q=>({id:q.id,concept:q.concept,answer:state.answers[phase][q.id],correct:state.answers[phase][q.id]===q.correct}))])),learning:state.learning};
 if(state.mode==='school')return common;
 return {...common,practice:state.practice,teachBack:{pre:state.open.pre,post:state.open.post,ratings:state.ratings,preScore:reviewScore(state,'pre'),postScore:reviewScore(state,'post')},feedback:state.feedback,observation:state.observation,adjustment:state.adjustment};
}
const cell=v=>{let s=String(v??'');if(/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
export function toCSV(data){
 if(!data||data.mode==='school')return '';
 const rows=[['participante','curriculo','tempo_total_s','tempo_ativo_s','antes_de_5','depois_de_5','evolucao_pp','conceito','antes_correto','depois_correto','resposta_aberta_antes','resposta_aberta_depois','rubrica_antes_de_3','rubrica_depois_de_3','dificuldade_observada','ajuste','avaliacao_experiencia','respostas_json','pratica_json','aprendizado_json','tempos_json','rubrica_json']];
 for(const c of data.scores.concepts)rows.push([data.participant,data.curriculum,data.elapsedSeconds,data.activeSeconds,data.scores.before,data.scores.after,data.scores.delta,c.label,c.before,c.after,data.teachBack.pre,data.teachBack.post,data.teachBack.preScore,data.teachBack.postScore,data.observation,data.adjustment,data.feedback,JSON.stringify(data.answers),JSON.stringify(data.practice),JSON.stringify(data.learning),JSON.stringify(data.stageSeconds),JSON.stringify(data.teachBack.ratings)]);
 return '\uFEFF'+rows.map(r=>r.map(cell).join(';')).join('\r\n');
}
