# Change: import-decklists

## Why

Listas prontas de decks circulam em Moxfield, Archidekt, Manabox e texto puro. Importá-las
evita remontar decks manualmente e foi uma decisão explícita do dono do produto: entra no MVP.

## What Changes

- Importação de listas de decks nos formatos Moxfield, Archidekt, Manabox e texto puro.
- Deck criado com o formato escolhido; cada carta marcada como possuída/alocada ou faltante.
- Cartas não possuídas não são alocadas "no vazio".
- Importação segue alocação com aviso, sem bloqueio.

## Impact

- Specs afetadas: `import-export` (delta sobre a spec criada em `import-manabox-csv`).
- Origem: PDF cap. 10 · HU-IMP-02 · RN-IMP-02/03/04/05 · CA-IMP-02.
