# Spec: collection — Coleção

## Purpose

Definir o registro, a listagem, a edição e a remoção dos itens da coleção, com todos os
atributos de cada cópia e o local de guarda. A coleção é privada por padrão. Não existe
campo de preço pago em nenhum lugar do sistema. Fonte: PDF cap. 5 (HU-COL-01..04,
RN-COL-01..08, CA-COL-01..03).

## Requirements

### Requirement: Registrar carta com todos os atributos [MVP]

- **ID:** REQ-COL-01
- **Rastreabilidade:** HU-COL-01 · RN-COL-01
- **Texto:** O sistema SHALL permitir adicionar uma carta informando quantidade, edição,
  foil, condição, idioma e onde ela está guardada. WHEN o usuário adiciona a carta, THEN o
  item registra: carta (impressão), quantidade, foil ou não-foil, condição, idioma e local
  de guarda.
- **Scenario:** Adicionar carta completa
  - **Dado** um usuário na tela de adição
  - **Quando** ele informa quantidade, edição, foil, condição, idioma e local de guarda
  - **Então** o item é criado com todos esses atributos registrados

### Requirement: Condição padrão Near Mint; itens distintos por atributo [MVP]

- **ID:** REQ-COL-02
- **Rastreabilidade:** RN-COL-02
- **Texto:** O sistema SHALL usar Near Mint como condição padrão ao adicionar um item. WHEN
  a mesma impressão diferir em foil, condição, idioma ou local de guarda, THEN ela existe
  em itens distintos; WHEN os itens forem idênticos em todos os atributos, THEN suas
  quantidades são somadas.
- **Scenario:** Mesma impressão, atributos diferentes
  - **Dado** uma impressão já registrada como não-foil
  - **Quando** o usuário adiciona a mesma impressão como foil
  - **Então** um item distinto é criado, sem somar quantidades

### Requirement: Preço pago não é guardado [MVP]

- **ID:** REQ-COL-03
- **Rastreabilidade:** RN-COL-03 · CA-COL-03
- **Texto:** O sistema SHALL NOT ter campo de preço de compra em nenhum item, tela,
  importação ou exportação. WHEN qualquer tela, relatório ou exportação da coleção é gerada,
  THEN nenhum campo ou valor de preço pago aparece. Só existem preços atuais (ver spec
  `pricing`).
- **Scenario:** Nenhum preço pago em lugar nenhum
  - **Dado** a coleção com itens registrados
  - **Quando** o usuário abre qualquer tela, relatório ou exportação
  - **Então** nenhum campo ou valor de preço pago aparece

### Requirement: Quantidade nunca negativa; redução abaixo do alocado avisa sem bloquear [MVP]

- **ID:** REQ-COL-04
- **Rastreabilidade:** RN-COL-04 · CA-COL-01
- **Texto:** O sistema SHALL manter a quantidade de um item sempre maior ou igual a zero.
  WHEN o usuário reduz a quantidade para abaixo do total já alocado a decks, THEN o sistema
  avisa informando quais decks serão afetados, mas salva a alteração mesmo assim.
- **Scenario:** Reduzir quantidade abaixo do alocado
  - **Dado** um item com quantidade 3 e 2 cópias alocadas a um deck
  - **Quando** o usuário reduz a quantidade para 1
  - **Então** o sistema avisa quais decks ficam com alocação acima do possuído e, mesmo assim, salva a alteração

### Requirement: Remover item com alocações exige confirmação e remove as alocações [MVP]

- **ID:** REQ-COL-05
- **Rastreabilidade:** RN-COL-05
- **Texto:** O sistema SHALL exigir confirmação para remover um item que tenha alocações.
  WHEN a remoção é confirmada, THEN as alocações correspondentes são removidas.
- **Scenario:** Remover item alocado
  - **Dado** um item alocado a um deck
  - **Quando** o usuário confirma a remoção do item
  - **Então** as alocações correspondentes são removidas junto com o item

### Requirement: Local de guarda do usuário; deck tem prioridade de exibição [MVP]

- **ID:** REQ-COL-06
- **Rastreabilidade:** HU-COL-04 · RN-COL-06 · CA-COL-02
- **Texto:** O sistema SHALL registrar o local de guarda como texto/classificação do próprio
  usuário (ex.: pasta, caixa, deck). WHEN a cópia está alocada a um deck, THEN o deck é o
  local exibido com prioridade no detalhe da carta.
- **Scenario:** Carta alocada mostra o deck como local
  - **Dada** uma carta alocada ao deck "World Shaper"
  - **Quando** o usuário abre seu detalhe
  - **Então** vê o nome desse deck como seu local
- **Scenario:** Carta sem alocação mostra pasta/caixa
  - **Dada** a mesma carta sem alocação
  - **Quando** o usuário abre seu detalhe
  - **Então** vê a pasta/caixa registrada

### Requirement: Imagem oficial em alta qualidade, com fallback de idioma [MVP]

- **ID:** REQ-COL-07
- **Rastreabilidade:** RN-COL-07
- **Texto:** O sistema SHALL exibir toda carta com a imagem oficial em alta qualidade obtida
  de fonte externa (Scryfall, ou Moxfield como alternativa), referenciada pelo `scryfall_id`.
  WHEN não houver imagem no idioma da cópia, THEN exibe-se a imagem em inglês da mesma
  impressão, mantendo o nome e os dados no idioma registrado.
- **Scenario:** Imagem em português indisponível
  - **Dada** uma cópia em português sem imagem nesse idioma
  - **Quando** o usuário abre o detalhe da carta
  - **Então** vê a imagem em inglês da mesma impressão, com nome e dados em português

### Requirement: Coleção privada por padrão [MVP]

- **ID:** REQ-COL-08
- **Rastreabilidade:** HU-COL-02 · RN-COL-08
- **Texto:** O sistema SHALL manter a coleção privada por padrão. WHEN outro usuário tenta
  vê-la sem amizade aceita e liberação explícita, THEN ele não vê nada (ver spec
  `friends-privacy`).
- **Scenario:** Coleção não liberada
  - **Dada** uma coleção sem liberação explícita
  - **Quando** outro usuário tenta acessá-la
  - **Então** ele não vê nenhuma carta da coleção
