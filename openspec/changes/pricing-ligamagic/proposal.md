# Change: pricing-ligamagic

## Why

O valor da coleção em reais é um dos motivos do produto existir, mas a LigaMagic não tem API
pública oficial. O preço precisa vir por um adaptador isolado, com cache diário, data e fonte
sempre visíveis, e Scryfall como fallback — sem alertas e sem guardar preço pago.

## What Changes

- Adaptador LigaMagic (fonte principal, R$) isolado, com interface própria.
- Cache diário; se a consulta falhar, exibe o último preço em cache com sua data original.
- Scryfall como fallback quando a LigaMagic não responder ou não tiver a carta.
- Toda exibição de preço mostra data e fonte; valor representativo documentado quando a
  fonte oferecer mais de uma oferta.
- Totais da coleção e de cada deck; cartas sem preço excluídas da soma e contadas à parte.
- Preços offline são os do último cache. Sem alertas de preço. Sem histórico no MVP.

## Impact

- Specs afetadas: `pricing` (nova).
- Origem: PDF cap. 9 · HU-PRE-01..03 · RN-PRE-01..09 · CA-PRE-01..03.
- Fora desta change: histórico de preços (pós-MVP, REQ-PRE-10).
