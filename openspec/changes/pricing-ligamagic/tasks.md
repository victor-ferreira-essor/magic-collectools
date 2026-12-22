# Tasks: pricing-ligamagic

## 1. Adaptador

- [ ] 1.1 Criar o adaptador LigaMagic como módulo isolado, com interface própria.
- [ ] 1.2 Documentar, na change, qual valor representa o preço exibido quando a fonte oferecer mais de uma oferta.
- [ ] 1.3 Implementar fallback Scryfall.

## 2. Cache e exibição

- [ ] 2.1 Cache diário de preços (impressão, valor, fonte, data).
- [ ] 2.2 Falha na consulta exibe o último preço em cache com sua data original (CA-PRE-01).
- [ ] 2.3 Toda exibição de preço mostra data e fonte; offline, últimos preços em cache.
- [ ] 2.4 Mostrar o preço como mais uma linha da comparação de cartas, com fonte e data (decisão P3 do design de `card-comparison`). Verificar: comparar duas cartas, uma com preço e outra sem.

## 3. Totais

- [ ] 3.1 Total da coleção e de cada deck; cartas sem preço contadas à parte (CA-PRE-02).
- [ ] 3.2 Confirmar: nenhum alerta de preço em nenhuma situação.

## 4. Validação

- [ ] 4.1 Testar falha da LigaMagic com preço em cache de ontem.
- [ ] 4.2 Rodar `openspec validate`.
