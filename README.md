# AprendeInvest Global e Lina Escolar

Protótipo educacional do desafio **Meu primeiro investimento internacional**. As duas modalidades compartilham os motores de jogo e aprendizagem e usam currículos, avaliações e sessões independentes.

- **Global** mantém o Capi e a expedição sobre câmbio, cotas, tokenização, carteira, registros e riscos.
- **Lina Escolar** usa situações fictícias com jogos, pizza, ingressos, credenciais, vendas e projetos de turma. O guia gráfico está identificado como provisório. A substituição pela Lina oficial depende da disponibilidade dos materiais e da confirmação das permissões de uso.

## Executar

Na raiz do projeto, rode `py -m http.server 8000` no Windows ou `python -m http.server 8000` nos demais sistemas. Abra http://localhost:8000. O aplicativo usa HTML, CSS e JavaScript, sem dependências de execução. Os testes de lógica rodam com `npm test` em Node.js 20+.

## Aprendizagem adaptativa

Cada região ensina antes da prática. Se uma escolha sugere uma dificuldade, o professor seleciona uma explicação específica, mostra outro exemplo e pede que a pessoa aplique a ideia em uma situação nova. Há até duas intervenções obrigatórias por sessão. A trilha opcional em **Progresso → Meu conhecimento** permite reforçar competências específicas. Regiões concluídas continuam valendo 20 XP e um selo, uma única vez.

O mapa reúne 21 competências. Um acerto inicia a evidência, dois contextos distintos sem dificuldade em aberto permitem registrar compreensão demonstrada. Erros são hipóteses de interpretação. O painel separa tempo, consultas e conclusão das evidências de prática e transferência. As avaliações pré e pós têm cinco itens fixos por modalidade, sem gabarito durante a aplicação. No Global, existe também uma explicação aberta avaliada por rubrica humana. Na Lina Escolar, a mesma etapa é reflexiva e nenhum texto é coletado.

## Dados e painel do professor

- Os estados usam `aprendeinvest-global-v5` e `aprendeinvest-lina-school-v1`. Dados de versões antigas permanecem nas chaves anteriores, sem migração de evidências.
- O formato JSON `aprendeinvest-evidence-v3` identifica modalidade, versão curricular e código aleatório da sessão. Depois de concluir e autorizar, o Global exporta JSON e CSV. A Lina Escolar exporta JSON, sem texto livre.
- O painel do professor importa arquivos escolares v1 autorizados, valida campos e avaliações, rejeita duplicados pelo código de sessão e recalcula os resultados. O navegador mantém os dados importados até a limpeza manual.
- É possível revogar a autorização para novas exportações e apagar a sessão local. Cópias já exportadas são geridas por quem as recebeu. A opção do aplicativo não substitui os procedimentos da escola e dos responsáveis.
- Todos os dados e cálculos ficam no navegador. Os exemplos usam valores e eventos fictícios.

## Arquitetura

- `src/core/state.js` controla o fluxo e a persistência por modalidade. `src/core/adaptive.js` consolida métricas, evidências e intervenções.
- `src/data/adaptive.js` reúne competências, hipóteses e verificações. `src/data/school*.js` reúne currículo e contextos escolares.
- `src/minigames/` reaproveita o motor de prática e oferece visualizações por modalidade.
- `src/core/export.js` gera resultados. `src/core/teacher.js` valida e agrega sessões.
- `src/pages/knowledge.js`, `entry.js` e `teacher.js` implementam a trilha, a entrada e o painel.

A duração-alvo de 15 minutos, a aprendizagem e a equivalência das avaliações dependem de validação com participantes. O protótipo original antecede a janela anunciada do evento. Confirme com a organização as regras de reutilização e declare o uso de IA na submissão. Consulte o [protocolo de validação](docs/validation-protocol.md).

Referências de conteúdo: [CVM — tokenização](https://conteudo.cvm.gov.br/legislacao/pareceres-orientacao/pare040.html), [CVM — fundos](https://www.gov.br/investidor/pt-br/investir/tipos-de-investimentos/fundos-de-investimentos), [CVM — risco e retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno) e [CVM — diversificação e cuidados](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas).
