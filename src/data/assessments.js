// Parallel forms: same concept and difficulty target, different context. No feedback during either form.
const item=(id,concept,prompt,options,correct)=>({id,concept,prompt,options:[...options,'Ainda não sei'],correct});
export const concepts=[['shares','Cota'],['tokens','Tokenização'],['wallet','Carteira'],['records','Registro'],['risk','Risco']];
export const forms={
 pre:[
 item('a1','shares','Um fundo é dividido em 100 partes iguais. Joana compra uma parte. O que ela possui?',['Um rendimento mensal fixo','Uma participação conforme as regras do fundo','Todos os bens do fundo'],1),
 item('a2','tokens','Uma participação recebe um token digital. O que mudou?',['Sua representação digital','O retorno se tornou garantido','O ativo passou a existir automaticamente'],0),
 item('a3','wallet','Pedro usa uma carteira digital para acessar tokens. Qual é a função das credenciais?',['Garantir o preço dos tokens','Eliminar o risco do emissor','Permitir o controle ou acesso aos tokens'],2),
 item('a4','records','Um registro em blockchain mostra que um token foi transferido. O que isso demonstra?',['Que o investimento é seguro','Que aquela movimentação foi registrada','Que o ativo físico existe'],1),
 item('a5','risk','Uma cota mantém seu preço em dólares, mas o dólar cai em reais. O valor em reais pode cair?',['Sim, por causa do câmbio','Não, pois a cota não mudou de preço','Não, se houver registro digital'],0)],
 post:[
 item('b1','shares','Um patrimônio fictício tem 20 cotas iguais. Ana compra duas. O que isso representa?',['Direito a um lucro garantido','Propriedade direta de cada bem','Uma participação conforme as regras do patrimônio'],2),
 item('b2','tokens','Uma empresa representa direitos de um investimento com tokens. O que o token faz?',['Elimina a possibilidade de prejuízo','Representa digitalmente os direitos definidos','Comprova sozinho a existência do ativo'],1),
 item('b3','wallet','Rafa recebe tokens e usa uma carteira. Para que servem as chaves de acesso?',['Para acessar ou controlar os tokens','Para assegurar liquidez imediata','Para garantir que o ativo valorize'],0),
 item('b4','records','Uma rede registra a emissão de duas cotas digitais. O que pode ser verificado nesse registro?',['A qualidade do investimento','A existência de todos os bens fora da rede','A emissão registrada na rede'],2),
 item('b5','risk','Uma cota continua valendo US$ 50. Cada dólar passa a valer menos reais. O que pode acontecer?',['O registro impede perdas','Seu valor em reais pode cair','Seu valor em reais não pode mudar'],1)]
};
export const openPrompts={
 pre:'Um amigo diz que uma cota tokenizada não pode dar prejuízo porque está em blockchain. Como você responderia?',
 post:'Uma amiga diz que não precisa se preocupar com perdas porque sua cota digital está registrada em blockchain. Como você explicaria essa situação?'
};
export const rubric=[
 {id:'representation',label:'Distingue representação digital de desempenho'},
 {id:'record',label:'Explica que o registro não garante segurança ou retorno'},
 {id:'risk',label:'Cita um mecanismo concreto de perda (câmbio, mercado, liquidez ou emissor)'}
];
export const revisions={
 frontiers:{title:'Outra moeda, outro valor',prompt:'US$ 100 continuam US$ 100, mas o dólar cai. O valor em reais pode diminuir?',options:['Sim','Não','Apenas se o token desaparecer'],correct:0,why:'A moeda de conversão também influencia o valor em reais.'},
 shares:{title:'Uma parte, não uma promessa',prompt:'Se uma cota representa 5% de um fundo, o lucro é garantido?',options:['Sim','Não, a participação não garante retorno','Sim, se for digital'],correct:1,why:'Participação e desempenho são coisas diferentes.'},
 tokens:{title:'O certificado não é o patrimônio',prompt:'Um token descreve um imóvel. O que ainda é necessário verificar?',options:['Só a cor do token','Nada, já existe um registro','Documentos, direitos e existência do ativo'],correct:2,why:'A representação não prova, por si só, o ativo subjacente.'},
 wallet:{title:'Quem tem acesso?',prompt:'Em autocustódia, perder as chaves pode causar o quê?',options:['Perda de acesso aos tokens','Retorno garantido','Resgate automático'],correct:0,why:'O controle das credenciais é parte do risco de acesso.'},
 records:{title:'Registro não é garantia',prompt:'Uma transferência confirmada prova que a empresa consegue pagar suas dívidas?',options:['Sim','Não, prova apenas o evento registrado','Sim, se houver vários blocos'],correct:1,why:'Para saber se a empresa consegue pagar suas contas, é preciso consultar outras informações.'},
 risk:{title:'Preço e liquidez',prompt:'Uma cota tem preço estimado, mas não há comprador. É possível resgatá-la imediatamente?',options:['Sempre','Sim, se for tokenizada','Não necessariamente'],correct:2,why:'Ter valor estimado não significa que exista liquidez imediata.'},
 final:{title:'Conecte as descobertas',prompt:'Qual informação é indispensável além do token?',options:['Documentos e condições do investimento','Apenas o símbolo digital','Apenas a quantidade de blocos'],correct:0,why:'Os direitos, riscos e regras não são garantidos pelo token.'}
};
