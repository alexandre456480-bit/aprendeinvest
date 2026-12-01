import {forms,openPrompts} from './assessments.js';
import {schoolForms,schoolPrompts} from './school.js';

export const curricula={
 global:{id:'global',version:'global-v5',name:'AprendeInvest Global',forms,prompts:openPrompts},
 school:{id:'school',version:'lina-school-v1',name:'Lina Escolar',forms:schoolForms,prompts:schoolPrompts}
};
export const curriculumFor=mode=>Object.hasOwn(curricula,mode)?curricula[mode]:curricula.global;
export const formsFor=state=>curriculumFor(state.mode).forms;
