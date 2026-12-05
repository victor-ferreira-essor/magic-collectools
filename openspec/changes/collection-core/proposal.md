# Change: collection-core

## Why

A coleção é o coração do produto: sem o registro fiel das cópias físicas (quantidade, edição,
foil, condição, idioma, local de guarda), decks, scan, preços e importação não têm sobre o
que operar. Esta change entrega o CRUD completo da coleção no PC e no celular.

## What Changes

- CRUD de itens da coleção com todos os atributos (quantidade, edição, foil, condição com
  padrão Near Mint, idioma, local de guarda).
- Itens distintos por atributo; quantidades somadas quando idênticos.
- Quantidade nunca negativa; reduzir abaixo do alocado avisa quais decks são afetados, sem
  bloquear.
- Remoção de item com alocações exige confirmação e remove as alocações.
- Imagem oficial em alta qualidade (Scryfall/Moxfield), com fallback para inglês quando não
  houver imagem no idioma da cópia.
- Coleção privada por padrão.
- **Sem campo de preço pago em nenhum lugar do sistema.**

## Impact

- Specs afetadas: `collection` (nova).
- Origem: PDF cap. 5 · HU-COL-01..04 · RN-COL-01..08 · CA-COL-01..03.
- Fora desta change: decks, scan, preços, busca, importação, amigos.
