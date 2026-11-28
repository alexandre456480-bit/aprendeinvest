# AprendeInvest Global

Experiência educacional gamificada sobre investimentos internacionais, cotas tokenizadas e riscos. Protótipo frontend local, sem login, backend, Supabase, blockchain real, carteira real ou integração externa.

## Guia de aprendizagem (versão 4)

Cada região começa com explicações, exemplos cotidianos, diagramas e uma frase-chave. São 13 blocos de ensino, cinco perguntas de prática (antes eram 11), três demonstrações guiadas de risco e os minigames originais, com uma atividade de classificação final. As avaliações formais de cinco questões antes e cinco depois, explicações abertas e revisão adaptativa continuam separadas. As atividades permitem consultar novamente as explicações. As analogias têm limites explícitos. O novo currículo tem sua própria chave local v4 para não misturar evidências de versões diferentes. Os registros anteriores permanecem separados. A duração de 15 minutos é uma meta a validar com voluntários.

## Passo 2 — experiência jogável (base histórica)

A versão original do Passo 2 tinha sete regiões sequenciais e 18 etapas de prática; o guia v4 altera essa sequência. Permanecem os laboratórios e a classificação final. As simulações são fictícias e não recomendam produtos financeiros.

- Conversão: R$ 1.000 → US$ 200 ao câmbio fictício de R$ 5.
- Cotas: 2 de 10 cotas iguais de US$ 100, sem extrapolar o saldo da narrativa.
- Token Lab: inspecionar ativo, documentos e representação antes de emitir 2 tokens fictícios.
- Carteira: escolher uma forma de custódia e simular recebimento; não existem chaves reais.
- Registro: emissão, transferência e confirmação em registros didáticos.
- Risco: R$ 935, R$ 1.080 e resgate indisponível, além de diversificação em três eventos.
- Missão final: classificar informações e aplicar conceitos em novas perguntas.

A progressão registra conclusão, não comprovação de domínio. Cada região concede 20 XP e um selo uma única vez. Revisões não multiplicam recompensas. O saldo narrativo não muda pelos experimentos de risco, que são independentes. Uma atividade interrompida reinicia; regiões concluídas persistem no navegador. Cada versão usa chave de armazenamento própria e não converte as prévias do Passo 1 em créditos de conclusão.

## Executar

Na raiz: `python -m http.server 8000` (Windows: `py -m http.server 8000`). Acesse http://localhost:8000. Não é necessário npm para executar. As rotas usam hash.

Testes de regressão: com Node.js 20+ instalado, `npm test` (nenhuma dependência). Inclui cálculos, regras de desbloqueio, respostas incorretas, conclusão e recompensas. A revisão visual em navegadores/dispositivos reais e os testes com participantes ainda estão pendentes.

## Arquitetura

- `src/data/teaching.js`: blocos didáticos e frases-chave
- `src/minigames/teaching-view.js`: diagramas, cards e revisão de explicações
- `src/data/assessments.js`: formas paralelas, rubrica e banco de revisões
- `src/core/learning-engine.js`: pontuação, adaptação, tempo
- `src/core/export.js`: evidência e CSV protegido contra fórmulas
- `src/pages/assessment.js`: avaliações, relatório e pesquisa
- `tests/learning.test.js`: regressões pedagógicas e de privacidade

- `src/worlds.js`: trilha e glossário
- `src/minigames/content.js`: etapas, perguntas, explicações e dados fictícios
- `src/minigames/engine.js`: transições e regras puras
- `src/minigames/view.js`: componentes interativos
- `src/core/`: estado persistente, navegação e contrato de avaliação
- `src/pages/views.js`: telas complementares
- `src/app.js`: controle de eventos e renderização
- `src/art.js`, `src/styles.css`: ilustrações e design system
- `tests/game.test.js`: regressões automatizadas

Animações CSS não bloqueantes: portal, materialização de tokens, scanner, mascote, resultados, barras, transições e celebrações. Há suporte a prefers-reduced-motion e classificação por toque/teclado.

## Passo 3 — avaliação, adaptação e evidências

- Formas pré/pós com cinco conceitos, perguntas distintas de dificuldade planejada equivalente e opção "Ainda não sei"; confirmação sem feedback durante a avaliação.
- Duas explicações abertas equivalentes, avaliadas por humano com rubrica de três critérios; não entram no placar objetivo.
- Revisão adaptativa por região em que ocorreram erros na prática; máximo de duas obrigatórias para proteger a duração. Revisões opcionais após o pós-teste.
- Resultado real por conceito, acertos antes/depois e diferença em pontos percentuais.
- Tempo total do início até a entrega final (inclui pausas) e tempo de página visível por etapa. Não há cronômetro regressivo.
- Modo pesquisa opcional, código aleatório, armazenamento local, notas de observação e exportação CSV/JSON com consentimento. Nenhum envio externo. Uma sessão por navegador; exporte antes de reiniciar. Não inclua informações pessoais em texto livre; cópias exportadas precisam ser geridas pelo pesquisador.
- Acessibilidade: foco, opções sem cor como único sinal, contraste de botões, preferências de movimento reduzido e controle manual.
- Glossário com fontes por conceito, incluindo CVM e documentação técnica Ethereum como exemplo de rede.

A chave de estado v4 preserva os dados antigos em separado, mas exige uma nova jornada com diagnóstico: progresso de outras versões não constitui evidência de aprendizagem. A prática interrompida reinicia a região; avaliações confirmadas e regiões concluídas persistem. Não há dados fictícios de participantes. A equivalência planejada dos testes, a duração de 15 minutos, a acessibilidade e o aprendizado precisam ser validados com pessoas reais.

Veja [o protocolo de validação](docs/validation-protocol.md). A versão ainda não foi publicada nem validada com voluntários. A suíte de regressão cobre lógica, mas testes em navegador real continuam necessários.

## Origem e transparência

O AprendeInvest original e a adaptação inicial foram prototipados antes da janela anunciada do evento. Preservar o histórico, confirmar a elegibilidade e reutilização do trabalho com a organização e declarar uso de IA. Nenhuma alegação de aprovação pela organização ou validação pedagógica.

Referências: [CVM — Parecer 40](https://conteudo.cvm.gov.br/legislacao/pareceres-orientacao/pare040.html), [CVM — fundos](https://www.gov.br/investidor/pt-br/investir/tipos-de-investimentos/fundos-de-investimentos), [CVM — liquidez](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/liquidez), [CVM — risco e retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno), [CVM — cuidados](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas). Fontes específicas por conceito também estão no glossário. Conteúdo educacional sujeito à revisão por especialistas e aos testes com voluntários.
