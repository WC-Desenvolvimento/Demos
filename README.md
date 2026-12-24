# WC Solutions — Catálogo de demonstrações

Página: https://wc-desenvolvimento.github.io/Demos/

Cada pasta é a demonstração de um sistema (dados ficam só no aparelho de quem testa).
Para mudar textos, acessos ou a ordem do catálogo, edite a lista `SISTEMAS` no `index.html`.

## Sistemas com banco de dados
`cantinho-caseiro` e `elo-crm` usam, só aqui, um banco de exemplo (`comum/supabase-demo.js`) que guarda tudo no aparelho.
Eles não se conectam aos bancos reais. Os dados de exemplo do restaurante ficam em `comum/seed-restaurante.js`.
Para zerar os dados de exemplo num aparelho: abra o console e rode `__DEMO_DB__.limpar()`.

## Apresentação para o tablet
https://wc-desenvolvimento.github.io/Demos/apresentacao/
Funciona sem internet depois de aberta uma vez. Os três modelos internos (`apresentacao/demo`) voltam aos dados de exemplo a cada dia e não usam os dados das outras demonstrações.
