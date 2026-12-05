# Change: import-manabox-csv

## Why

A migração parte da coleção já cadastrada no Manabox. Sem a importação do CSV, o usuário
teria de redigitar 642 cartas — o que inviabiliza a adoção do app. Esta change entrega a
migração e a exportação, mecanismo oficial de backup.

## What Changes

- Importação do CSV do Manabox, com resumo prévio do que será criado, atualizado ou
  ignorado, incluindo linhas não reconhecidas com o motivo.
- Cartas não possuídas não são alocadas "no vazio": importação de deck deixa explícito o
  que entrou, o que já existia e o que falta.
- Importação segue alocação com aviso, sem bloqueio.
- Exportação em CSV/JSON a qualquer momento, sem limite, cobrindo coleção e decks — sem
  senhas, credenciais ou dados de outros usuários.
- Importação concluída pode ser desfeita enquanto for o lote mais recente daquele tipo.

## Impact

- Specs afetadas: `import-export` (nova, parte de importação Manabox + exportação).
- Origem: PDF cap. 10 · HU-IMP-01/03 · RN-IMP-01/03/04/05/06/07/08 · CA-IMP-01/03.
- Fora desta change: importação de listas de decks (change `import-decklists`).
