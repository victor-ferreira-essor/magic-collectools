# Tasks: decks-allocation

## 1. Modelo e criação

- [ ] 1.1 Modelar deck (usuário, nome, formato, comandante, visibilidade) e alocação (deck, item, quantidade) com Prisma + migration.
- [ ] 1.2 Criar deck com nome e formato; designar comandante em Commander.

## 2. Alocação com aviso, sem bloqueio

- [ ] 2.1 Adicionar cartas ao deck por quantidade, a partir da coleção.
- [ ] 2.2 Ao alocar sem cópias livres, exibir aviso com posses, alocações e os outros decks — e concluir a alocação (CA-DEC-01).
- [ ] 2.3 Na carta, listar os decks onde ela está, com quantidades (CA-DEC-03).

## 3. Totais e exclusão

- [ ] 3.1 Exibir o valor total estimado de cada deck.
- [ ] 3.2 Excluir deck desaloca as cartas sem excluir itens da coleção.

## 4. Validação

- [ ] 4.1 Testar o cenário de 1 cópia em dois decks: aviso nomeia o primeiro deck e a carta é gravada no segundo (CA-DEC-01).
- [ ] 4.2 Rodar `openspec validate`.
