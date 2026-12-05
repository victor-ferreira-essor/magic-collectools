# Spec: import-export — Importação e exportação

## Purpose

Definir a migração da coleção do Manabox via CSV, a importação de listas de decks
(Moxfield, Archidekt, Manabox, texto puro) e a exportação da coleção e dos decks em
CSV/JSON a qualquer momento. A exportação é o mecanismo oficial de backup do usuário.
Fonte: PDF cap. 10 (HU-IMP-01..03, RN-IMP-01..08, CA-IMP-01..03).

## Requirements

### Requirement: Importação do CSV do Manabox é o caminho oficial de migração [MVP]

- **ID:** REQ-IMP-01
- **Rastreabilidade:** HU-IMP-01 · RN-IMP-01 · CA-IMP-01
- **Texto:** O sistema SHALL importar a coleção pelo CSV exportado do Manabox. WHEN o usuário
  importa o CSV real com 642 cartas e confirma o resumo, THEN a coleção passa a conter as
  642 cartas com edição, foil, condição e idioma correspondentes ao arquivo.
- **Scenario:** Migração das 642 cartas
  - **Dado** o CSV real exportado do Manabox com 642 cartas
  - **Quando** o usuário importa e confirma o resumo
  - **Então** a coleção passa a conter as 642 cartas com edição, foil, condição e idioma correspondentes ao arquivo

### Requirement: Importação de listas de decks entra no MVP [MVP]

- **ID:** REQ-IMP-02
- **Rastreabilidade:** HU-IMP-02 · RN-IMP-02 · CA-IMP-02
- **Texto:** O sistema SHALL importar listas prontas de decks nos formatos de Moxfield,
  Archidekt, Manabox ou texto puro. WHEN o usuário confirma a importação, THEN o deck é
  criado com o formato escolhido.
- **Scenario:** Lista em texto puro
  - **Dada** uma lista de deck em texto puro colada na importação
  - **Quando** o usuário confirma
  - **Então** o deck é criado com o formato escolhido e cada carta é marcada como possuída/alocada ou faltante

### Requirement: Resumo prévio da importação, com linhas não reconhecidas [MVP]

- **ID:** REQ-IMP-03
- **Rastreabilidade:** RN-IMP-03
- **Texto:** O sistema SHALL mostrar, antes de confirmar, um resumo do que será criado,
  atualizado ou ignorado, incluindo linhas que não puderam ser reconhecidas, com o motivo.
- **Scenario:** Resumo antes de confirmar
  - **Dada** uma importação com linhas não reconhecidas
  - **Quando** o usuário vê o resumo prévio
  - **Então** vê o que será criado, atualizado ou ignorado, e o motivo de cada linha não reconhecida

### Requirement: Cartas não possuídas não são alocadas "no vazio" [MVP]

- **ID:** REQ-IMP-04
- **Rastreabilidade:** RN-IMP-04
- **Texto:** O sistema SHALL deixar explícito, carta a carta, na importação de deck, o que
  entrou na coleção, o que já existia e o que falta — sem inventar posse. WHEN uma carta da
  lista não é possuída pelo usuário, THEN ela NÃO é alocada "no vazio".
- **Scenario:** Carta faltante na lista
  - **Dada** uma lista de deck com uma carta que o usuário não possui
  - **Quando** o deck é importado
  - **Então** a carta aparece como faltante, sem alocação inventada

### Requirement: Importação segue alocação com aviso, sem bloqueio [MVP]

- **ID:** REQ-IMP-05
- **Rastreabilidade:** RN-IMP-05 · REQ-DEC-03 · REQ-DEC-04 · CA-IMP-02
- **Texto:** O sistema SHALL aplicar, nas importações, as regras REQ-DEC-03 e REQ-DEC-04.
  WHEN a lista colocar a mesma carta em decks diferentes além das cópias possuídas, THEN a
  importação avisa mostrando os outros decks envolvidos, mas não bloqueia a criação nem o
  gerenciamento dos decks.
- **Scenario:** Importação com alocação acima do possuído
  - **Dada** uma lista que coloca a mesma carta em decks diferentes além das cópias possuídas
  - **Quando** o usuário confirma a importação
  - **Então** o aviso correspondente é exibido sem bloquear a criação do deck

### Requirement: Exportação CSV/JSON a qualquer momento, sem limite [MVP]

- **ID:** REQ-IMP-06
- **Rastreabilidade:** HU-IMP-03 · RN-IMP-06 · CA-IMP-03
- **Texto:** O sistema SHALL permitir exportar coleção e decks em CSV/JSON a qualquer momento,
  sem limite, cobrindo a coleção (com todos os atributos) e os decks (com formato, comandante
  e alocações). WHEN a exportação é gerada, THEN ela contém todas as cartas e decks atuais e
  pode ser reimportada ou aberta como planilha sem perda dos atributos definidos em
  REQ-COL-01.
- **Scenario:** Exportação completa
  - **Dado** um usuário com coleção e decks
  - **Quando** ele gera a exportação
  - **Então** o arquivo contém todas as cartas e decks atuais, sem perda de atributos

### Requirement: Exportação nunca contém segredos nem dados de outros usuários [MVP]

- **ID:** REQ-IMP-07
- **Rastreabilidade:** RN-IMP-07
- **Texto:** O sistema SHALL NOT incluir na exportação senha, credenciais ou dados de outros
  usuários. Interesses e amizades não fazem parte da exportação da coleção.
- **Scenario:** Exportação sem dados alheios
  - **Dada** uma exportação gerada
  - **Quando** seu conteúdo é inspecionado
  - **Então** não há senha, credenciais ou dados de outros usuários

### Requirement: Importação concluída pode ser desfeita (lote mais recente) [MVP]

- **ID:** REQ-IMP-08
- **Rastreabilidade:** RN-IMP-08 · REQ-SCA-08
- **Texto:** O sistema SHALL permitir desfazer uma importação concluída enquanto for o lote
  mais recente daquele tipo, seguindo o mesmo espírito do desfazer do scan (REQ-SCA-08).
- **Scenario:** Desfazer importação
  - **Dada** uma importação concluída como lote mais recente daquele tipo
  - **Quando** o usuário desfaz a importação
  - **Então** os itens criados por ela são removidos
