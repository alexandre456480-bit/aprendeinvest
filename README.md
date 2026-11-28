# AprendeInvest Global

Experiência educacional gamificada sobre investimentos internacionais, cotas tokenizadas e riscos. Protótipo frontend local, sem login, backend, Supabase, blockchain real, carteira real ou integração externa.

## Passo 2 — experiência jogável

Sete regiões sequenciais, 18 etapas interativas de prática, feedback com novas tentativas, seis laboratórios revisáveis após desbloqueio e uma missão final com classificação por arrastar ou selecionar peças. As simulações são fictícias e não recomendam produtos financeiros.

- Conversão: R$ 1.000 → US$ 200 ao câmbio fictício de R$ 5.
- Cotas: 2 de 10 cotas iguais de US$ 100, sem extrapolar o saldo da narrativa.
- Token Lab: inspecionar ativo, documentos e representação antes de emitir 2 tokens fictícios.
- Carteira: escolher uma forma de custódia e simular recebimento; não existem chaves reais.
- Registro: emissão, transferência e confirmação em registros didáticos.
- Risco: R$ 935, R$ 1.080 e resgate indisponível, além de diversificação em três eventos.
- Missão final: classificar informações e aplicar conceitos em novas perguntas.

A progressão registra conclusão, não comprovação de domínio. Cada região concede 20 XP e um selo uma única vez. Revisões não multiplicam recompensas. O saldo narrativo não muda pelos experimentos de risco, que são independentes. Uma atividade interrompida reinicia; regiões concluídas persistem no navegador. A versão usa chave de armazenamento própria e não converte as prévias do Passo 1 em créditos de conclusão.

## Executar

Na raiz: `python -m http.server 8000` (Windows: `py -m http.server 8000`). Acesse http://localhost:8000. Não é necessário npm para executar. As rotas usam hash.

Testes de regressão: com Node.js 20+ instalado, `npm test` (nenhuma dependência). Inclui cálculos, regras de desbloqueio, respostas incorretas, conclusão e recompensas. A revisão visual em navegadores/dispositivos reais e os testes com participantes ainda estão pendentes.

## Arquitetura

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

## Próximo passo

Implementar pré/pós-teste equivalente, motor adaptativo, atividade aberta com rubrica humana, exportação anônima, validação de acessibilidade, revisão de fontes e testes com participantes. O diagnóstico permanece uma introdução, sem pontuação. O tempo-alvo de 15 minutos ainda precisa ser medido. Não há resultados pedagógicos inventados.

## Origem e transparência

O AprendeInvest original e a adaptação inicial foram prototipados antes da janela anunciada do evento. Preservar o histórico, confirmar a elegibilidade e reutilização do trabalho com a organização e declarar uso de IA. Nenhuma alegação de aprovação pela organização ou validação pedagógica.

Referências iniciais: [CVM — risco e retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno), [CVM — cuidados](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas). Conteúdo educacional preliminar; fontes específicas e revisão completa previstas no Passo 3.
