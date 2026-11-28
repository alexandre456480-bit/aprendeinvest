// Contract for future assessments. Preview events deliberately do not count as evidence.
export const assessmentStatus=Object.freeze({available:false,reason:'Avaliações serão implementadas no passo 3.'});
export function conceptStatus(state,conceptId){return state.visited.includes(conceptId)?'explored':'not-explored';}
