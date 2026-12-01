const card=(title,lead,visual,example,connection,limit,remember)=>({type:'teach',title,lead,visual,parts:[['Experimente',example],['Na vida financeira',connection],['Onde a comparação termina',limit]],remember});
export const schoolTeaching={
 frontiers:[
  card('Um jogo, duas moedas','Uma loja gringa vende um jogo por US$ 20. O preço em dólar não muda, mas o que sai da sua mesada pode mudar.','portal','Compare o mesmo jogo com o dólar a R$ 4, R$ 5 e R$ 6.','Multiplique o preço em dólar pela cotação em reais. Essa relação também afeta valores investidos no exterior.','A loja é fictícia. Compras reais podem incluir taxas.','O preço em reais depende da cotação.'),
  card('Um projeto pode dar certo ou não','Um estúdio usa recursos agora para criar um jogo. Ele espera vendê-lo mais tarde.','world','Pense no que aconteceria se pouca gente comprasse o jogo.','Investir é aplicar recursos buscando um benefício futuro. Outros mercados oferecem oportunidades e riscos diferentes.','Comprar o jogo para jogar é consumo. Participar de um investimento envolve condições e riscos próprios.','Investir envolve expectativa e incerteza.')
 ],
 shares:[
  card('A pizza da turma','Dez fatias iguais, uma pizza. Duas fatias correspondem a 20% do total.','pizza','Selecione duas fatias. Depois imagine que a pizza inteira sobe de R$ 40 para R$ 50.','Em um fundo, a quantidade de cotas pode ficar igual enquanto o valor de cada cota muda. Os direitos vêm das regras do fundo.','Uma cota não dá a você uma fatia física dos bens de um fundo.','Quantidade e valor são contas diferentes.')
 ],
 tokens:[
  card('Do evento ao ingresso','O torneio existe na quadra. O ingresso digital representa um direito de acesso.','ticket','Separe a quadra, a regra de entrada e o ingresso que aparece na tela.','Um token pode representar digitalmente direitos definidos em documentos, como uma participação.','Ingresso e itens de jogo têm funções diferentes das de uma cota tokenizada.','Evento, direito e representação têm papéis diferentes.'),
  card('O QR code não decide o que acontece','Se o torneio for cancelado, o desenho do QR code pode continuar igual.','token','Procure no regulamento quem organiza e quais são as condições de cancelamento.','O valor, os riscos e a possibilidade de saída de um investimento dependem da estrutura e de suas condições, mesmo com token.','Ingressos não reproduzem as regras de resgate de um investimento.','Tecnologia não garante retorno nem saída.')
 ],
 wallet:[
  card('Quem entra na conta?','Um jogo guarda seus itens na conta. Um acesso indevido pode permitir que outra pessoa use seus itens.','vault','Compare guardar sua credencial com delegar o acesso a um serviço.','Uma carteira pode dar controle sobre tokens por meio de chaves. Um custodiante pode administrar esse acesso.','Uma chave de carteira pode ter regras de recuperação diferentes de uma senha de jogo.','Quem controla o acesso pode autorizar ações.')
 ],
 records:[
  card('O diário compartilhado do torneio','A equipe registra emissão, passagem para outro estudante e validação de um ingresso de treino.','ledger','Abra três eventos em sequência. O histórico diz quem recebeu o ingresso fictício.','Em uma blockchain, blocos ligados por referências ajudam a conferir a integridade do histórico.','Mesmo um histórico íntegro não prova que o torneio aconteceu ou que o organizador cumprirá o combinado.','Confira o evento e o que está fora do registro.')
 ],
 risk:[
  card('A meta do celular','Seu plano depende de preços, prazo e de quanto dinheiro estará disponível quando precisar.','shield','Compare uma compra em dólar com preços diferentes. Depois anuncie um videogame fictício.','Preço do ativo e câmbio podem mudar. Liquidez é a possibilidade de transformar um ativo em dinheiro dentro de condições de prazo e preço.','Uma venda usada é uma analogia. Investimentos podem ter regras contratuais de saída.','Ter um valor estimado é diferente de ter dinheiro disponível.'),
  card('Dois planos, uma surpresa','A turma divide a meta entre duas ações. Uma chuva pode afetar as duas.','seed','Distribua R$ 100 fictícios entre dois planos e veja o efeito de três imprevistos.','Distribuir exposições pode reduzir concentração. Diferentes investimentos ainda podem perder valor juntos.','O jogo simplifica comportamentos, custos e prazos reais.','Distribuir ajuda, mas não impede perdas.')
 ],
 final:[
  card('Organize a história do torneio','Cada informação faz um trabalho. Junte o que viu nas missões.','map','A regra da turma define acesso. O passe digital representa esse direito. O histórico registra a movimentação.','Em investimentos, separe documentos, tokens e registros. Confira riscos e condições de saída.','A classificação do torneio é um exercício, sem emissão de ativos.','Regra, representação e registro se complementam.')
 ]
};
export const schoolNames={
 frontiers:'Loja Internacional de Jogos',shares:'Pizzaria da Turma',tokens:'Ingresso Digital',wallet:'Cofre Digital',
 records:'Histórico Compartilhado',risk:'Planejando Meu Objetivo',final:'Missão da Turma'
};

const item=(id,concept,prompt,options,correct)=>({id,concept,prompt,options:[...options,'Ainda não sei'],correct});
export const schoolForms={
 pre:[
  item('s-a1','shares','Uma turma divide um projeto em partes iguais. Uma pessoa contribui com uma parte. Em um investimento coletivo, o que seria parecido?',['Lucro fixo','Participação conforme as regras','Propriedade de todos os equipamentos'],1),
  item('s-a2','tokens','Um projeto de bicicletas cria um comprovante digital para representar uma participação. O que mudou?',['O jeito de representar o direito','O retorno ficou garantido','As bicicletas passaram a existir'],0),
  item('s-a3','wallet','Assim como usar uma credencial para entrar em uma conta de jogo, para que serve uma chave de carteira de tokens?',['Para garantir o preço','Para eliminar riscos do projeto','Para permitir acesso ou controle'],2),
  item('s-a4','records','O histórico de um torneio registra a transferência de um passe digital. O que você pode concluir?',['Que o torneio ocorreu sem problemas','Que a transferência foi registrada','Que a quadra estava aberta'],1),
  item('s-a5','risk','Um jogo custa US$ 20 e o dólar fica mais barato. Sem taxas, o que pode acontecer com o preço em reais?',['Pode cair','Fica igual porque são US$ 20','Fica protegido pelo recibo digital'],0)
 ],
 post:[
  item('s-b1','shares','Uma oficina fictícia financia um projeto com 20 partes iguais. O que duas partes representam em um investimento desse tipo?',['Lucro garantido','Cada ferramenta em sua casa','Uma participação definida pelas regras'],2),
  item('s-b2','tokens','Um estúdio emite um registro digital para representar direitos de participação em um projeto. O que esse registro faz?',['Evita todo prejuízo','Representa digitalmente os direitos definidos','Prova que todos os equipamentos existem'],1),
  item('s-b3','wallet','Você usa chaves para interagir com tokens de um projeto fictício. Qual é a função delas?',['Permitir acesso ou controle','Garantir venda imediata','Garantir valorização'],0),
  item('s-b4','records','O diário de uma feira registra a emissão de dois passes. O que o diário mostra?',['A qualidade da feira','A existência de todo o material','A emissão registrada'],2),
  item('s-b5','risk','Um acessório custa US$ 50 e cada dólar passa a valer menos reais. Sem taxas, qual efeito é possível?',['O comprovante impede a mudança','O preço em reais pode cair','O preço em reais precisa ficar igual'],1)
 ]
};
export const schoolPrompts={
 pre:'Uma pessoa diz que digitalizar a participação num projeto da feira garante que ele jamais dê prejuízo. Explique usando a situação fictícia.',
 post:'Uma pessoa diz que o registro digital do projeto da oficina evita qualquer perda. O que você diria usando só o exemplo fictício?'
};

export const schoolPractice={
 'money-switch':{title:'O jogo custa US$ 20. Com dólar a R$ 5, quanto custa sem taxas e o que a troca muda?',
  options:['A troca cria US$ 20 de lucro','Custa R$ 100. A conversão muda a unidade','Custa R$ 20']},
 'share-right':{title:'Você separou duas de dez fatias iguais. O que isso ajuda a entender sobre cotas?',
  options:['Uma participação de 20% neste exemplo','Um rendimento mensal garantido','O direito a todos os bens do fundo']},
 'token-right':{title:'Em um projeto de oficinas, o que muda quando o direito ganha uma representação digital?',
  options:['O projeto passa a dar lucro','O registro prova que a oficina existe','O direito passa a ser representado digitalmente','A saída do projeto fica garantida']},
 'private-key':{title:'Um perfil que imita o suporte pede a chave da carteira. Como proteger seu acesso?',
  options:['Enviar, pois a carteira só guarda dinheiro','Recusar e conferir o canal oficial','Enviar, pois o serviço elimina o risco']},
 'record-proof':{title:'O histórico do evento mostra que o passe foi transferido. O que foi confirmado?',
  options:['Que o evento dará lucro','Que a quadra está em boas condições','Que a transferência foi registrada']},
 'risk-plan':{title:'Para comprar um celular, você conta com dois valores fictícios. Um caiu e o outro só chega depois. O que fazer?',
  options:['Contar com o preço antigo','Contar com os dois hoje','Checar valores atuais e prazos','Assumir que dividir impediu qualquer perda']}
};
export const schoolScenarios=[
 {type:'risk-demo',scenario:0,title:'O acessório ficou mais barato?',hint:'Um acessório sai de US$ 20 para US$ 22 e o dólar cai de R$ 5 para R$ 4,25.',explanation:'O equivalente em reais cai de R$ 100 para R$ 93,50. O câmbio compensou a alta do preço em dólar.'},
 {type:'risk-demo',scenario:1,title:'O desconto em dólar bastou?',hint:'O preço cai de US$ 20 para US$ 18, mas o dólar sobe de R$ 5 para R$ 6.',explanation:'O equivalente sobe de R$ 100 para R$ 108. Compare sempre valores na mesma moeda.'},
 {type:'risk-demo',scenario:2,title:'Minha Primeira Venda',hint:'Seu videogame usado vale cerca de R$ 300, mas ninguém fez uma oferta hoje.',explanation:'Você pode anunciar por R$ 300 e mesmo assim precisar esperar. Liquidez depende da possibilidade de concluir a venda.'}
];
