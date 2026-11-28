# AprendeInvest Global

Protótipo frontend de uma experiência educacional sobre investimentos internacionais e cotas tokenizadas, adaptado do AprendeInvest original.

## Passo 1 — Fundação visual
Sete regiões navegáveis, entrada, diagnóstico demonstrativo, jornada, prévias de atividades, laboratório, carteira fictícia, progresso, conclusão e glossário. O estado registra apenas regiões exploradas; não representa conhecimento comprovado. Tempo-alvo de 15 minutos, ainda não medido com participantes. Não há backend, login, Supabase, carteira real, blockchain real ou serviços externos.

### Executar
Na raiz: `python -m http.server 8000` (ou `py -m http.server 8000` no Windows). Abra http://localhost:8000. Não requer npm ou instalação de dependências. Rotas por hash permitem links diretos e histórico do navegador em hospedagem estática.

### Arquitetura
- `src/worlds.js`: conteúdo preliminar e trilha.
- `src/art.js`: ilustrações SVG originais e ícones.
- `src/core/`: estado, navegação e contrato da avaliação.
- `src/components/ui.js`: componentes compartilhados.
- `src/pages/views.js`: telas e prévias.
- `src/styles.css`: design system responsivo.
- `src/app.js`: controlador de navegação e interações.

A versão global utiliza uma chave própria de armazenamento local, sem apagar o progresso do protótipo anterior. Reiniciar o percurso apaga apenas o estado global. Todos os valores exibidos são fictícios. As prévias não são instrumentos de avaliação.

### Próximos passos
2. Minigames educacionais, feedback, simulações e recompensas.
3. Pré/pós-teste equivalente, revisão adaptativa, coleta voluntária e anônima, exportação, revisão de fontes e testes com participantes.

### Origem e transparência
A fundação original foi criada antes do evento. Esta adaptação também é trabalho de prototipagem anterior à janela de desenvolvimento anunciada. Confirmar com a organização quais elementos preexistentes podem ser reutilizados na submissão; preservar o histórico e declarar a utilização de IA. Não há alegação de elegibilidade, validação pedagógica ou autorização de uso da marca/mascote oficial do evento.

Referências iniciais: [CVM — risco e retorno](https://www.gov.br/investidor/pt-br/investir/antes-de-investir/entenda-as-caracteristicas-dos-investimentos/risco-e-a-relacao-risco-x-retorno), [CVM — cuidados](https://www.gov.br/investidor/pt-br/investir/cuidados-ao-investir/evitando-problemas). Conteúdo preliminar a revisar.
