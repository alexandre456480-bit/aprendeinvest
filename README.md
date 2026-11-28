# AprendeInvest

Aprendizado financeiro gamificado, do zero à construção de carteiras.

## Fase 1 — Fundação visual
Frontend responsivo, sem autenticação, backend ou serviços externos. Abra com um servidor HTTP local: `python -m http.server 8000` e acesse `http://localhost:8000`. Não há dependências de execução.

A jornada apresenta oito mundos, uma demonstração interativa do primeiro nível, progressão local e telas conceituais de simulador, missões e perfil. Os demais conteúdos e a simulação financeira completa pertencem às fases seguintes. Valores de demonstração não representam investimentos reais.

## Estrutura
- `index.html`: shell e acessibilidade
- `src/styles.css`: design system e layout
- `src/worlds.js`: dados da jornada e lições
- `src/app.js`: interface e estado local
- `src/art.js`: ilustrações vetoriais originais

Dados locais podem ser apagados na tela de perfil.
