# Delta: import-export (change import-manabox-csv)

## ADDED Requirements

### Requirement: Importação do CSV do Manabox é o caminho oficial de migração [MVP]

O sistema SHALL importar a coleção pelo CSV exportado do Manabox. (REQ-IMP-01 · HU-IMP-01 ·
RN-IMP-01 · CA-IMP-01)

#### Scenario: Migração das 642 cartas

- **Dado** o CSV real exportado do Manabox com 642 cartas
- **Quando** o usuário importa e confirma o resumo
- **Então** a coleção passa a conter as 642 cartas com edição, foil, condição e idioma correspondentes ao arquivo

### Requirement: Resumo prévio da importação, com linhas não reconhecidas [MVP]

O sistema SHALL mostrar, antes de confirmar, um resumo do que será criado, atualizado ou
ignorado, incluindo linhas não reconhecidas, com o motivo. (REQ-IMP-03 · RN-IMP-03)

#### Scenario: Resumo antes de confirmar

- **Dada** uma importação com linhas não reconhecidas
- **Quando** o usuário vê o resumo prévio
- **Então** vê o que será criado, atualizado ou ignorado, e o motivo de cada linha não reconhecida

### Requirement: Cartas não possuídas não são alocadas "no vazio" [MVP]

O sistema SHALL deixar explícito, carta a carta, o que entrou na coleção, o que já existia e
o que falta — sem inventar posse. (REQ-IMP-04 · RN-IMP-04)

#### Scenario: Carta faltante na lista

- **Dada** uma lista de deck com uma carta que o usuário não possui
- **Quando** o deck é importado
- **Então** a carta aparece como faltante, sem alocação inventada

### Requirement: Importação segue alocação com aviso, sem bloqueio [MVP]

O sistema SHALL aplicar nas importações as regras REQ-DEC-03 e REQ-DEC-04: se a lista colocar
a mesma carta em decks diferentes além das cópias possuídas, avisa mostrando os outros decks
envolvidos, mas não bloqueia. (REQ-IMP-05 · RN-IMP-05)

#### Scenario: Importação com alocação acima do possuído

- **Dada** uma lista que coloca a mesma carta em decks diferentes além das cópias possuídas
- **Quando** o usuário confirma a importação
- **Então** o aviso correspondente é exibido sem bloquear a criação do deck

### Requirement: Exportação CSV/JSON a qualquer momento, sem limite [MVP]

O sistema SHALL permitir exportar coleção e decks em CSV/JSON a qualquer momento, sem limite,
cobrindo a coleção (todos os atributos) e os decks (formato, comandante e alocações).
(REQ-IMP-06 · HU-IMP-03 · RN-IMP-06 · CA-IMP-03)

#### Scenario: Exportação completa

- **Dado** um usuário com coleção e decks
- **Quando** ele gera a exportação
- **Então** o arquivo contém todas as cartas e decks atuais, sem perda de atributos

### Requirement: Exportação nunca contém segredos nem dados de outros usuários [MVP]

O sistema SHALL NOT incluir na exportação senha, credenciais ou dados de outros usuários;
interesses e amizades não fazem parte da exportação da coleção. (REQ-IMP-07 · RN-IMP-07)

#### Scenario: Exportação sem dados alheios

- **Dada** uma exportação gerada
- **Quando** seu conteúdo é inspecionado
- **Então** não há senha, credenciais ou dados de outros usuários

### Requirement: Importação concluída pode ser desfeita (lote mais recente) [MVP]

O sistema SHALL permitir desfazer uma importação concluída enquanto for o lote mais recente
daquele tipo. (REQ-IMP-08 · RN-IMP-08)

#### Scenario: Desfazer importação

- **Dada** uma importação concluída como lote mais recente daquele tipo
- **Quando** o usuário desfaz a importação
- **Então** os itens criados por ela são removidos
