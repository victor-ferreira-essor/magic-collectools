# Change: scan-continuous

## Why

Cadastrar cartas uma a uma por formulário torna inviável manter 642 cartas e inviabiliza
compras em loja/evento. O scan contínuo — mostrar cartas à câmera, sem botão, com feedback
imediato — é o requisito mais importante do produto e o critério de aceite do MVP.

## What Changes

- Sessão de scan contínuo no app instalado (PWA): mostrar a carta → identificação automática
  → feedback sonoro e visual → carta adicionada → aguardar a carta seguinte.
- Scan sempre de uma carta por vez. Várias cartas na mesma foto estão fora do escopo.
- Destino (só coleção, ou coleção + deck) e atributos padrão do lote antes ou durante a sessão.
- Correção da impressão (edição/foil) na hora; correção manual explícita para foil e dupla face.
- Desfazer o último lote por completo.
- Foto da câmera processada só em memória e descartada; imagem exibida é sempre a oficial.
- Alocação pelo scan segue as regras dos decks (aviso, sem bloqueio).
- Tecnologia proposta: OCR do nome + match no Scryfall, a validar nesta change.

## Impact

- Specs afetadas: `scan` (nova), `collection`, `decks` (alocação pelo scan).
- Origem: PDF cap. 7 e Apêndice A · HU-SCA-01..04 · RN-SCA-01..10 · CA-SCA-01..03.
- **Critério de aceite do MVP:** scan contínuo funcionando no app instalado, testado com
  cartas reais, antes de o MVP ser considerado pronto.
