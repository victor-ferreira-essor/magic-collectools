# Change: decks-allocation

## Why

Os 4 decks atuais do Victor precisam existir no app com formato e, em Commander, comandante
— e o usuário precisa saber onde cada carta está. A alocação é por quantidade, com aviso e
sem bloqueio: não reutilizar a mesma carta física entre decks é hábito pessoal dele, não
regra do sistema.

## What Changes

- Criar deck com nome e formato; em Commander, designar comandante visível no detalhe.
- Adicionar cartas da coleção ao deck por quantidade.
- Ver, a partir de uma carta, em quais decks ela está, com quantidades.
- Aviso ao alocar sem cópias livres: mostra quanto possui, quanto já está alocado e em
  qual(is) outro(s) deck(s) a carta já está — e conclui a alocação mesmo assim.
- Valor total estimado de cada deck (preços atuais das cartas alocadas).
- Excluir deck desaloca sem excluir itens da coleção. Decks privados por padrão.

## Impact

- Specs afetadas: `decks` (nova).
- Origem: PDF cap. 6 · HU-DEC-01..04 · RN-DEC-01..08 · CA-DEC-01..03.
- Fora desta change: cartas faltando (pós-MVP, REQ-DEC-09), amigos/privacidade de decks.
