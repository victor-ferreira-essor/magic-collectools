# Delta: collection (change collection-core)

## ADDED Requirements

### Requirement: Registrar carta com todos os atributos [MVP]

O sistema SHALL permitir adicionar uma carta informando quantidade, edição, foil, condição,
idioma e onde ela está guardada. (REQ-COL-01 · HU-COL-01 · RN-COL-01)

#### Scenario: Adicionar carta completa

- **Dado** um usuário na tela de adição
- **Quando** ele informa quantidade, edição, foil, condição, idioma e local de guarda
- **Então** o item é criado com todos esses atributos registrados

### Requirement: Condição padrão Near Mint; itens distintos por atributo [MVP]

O sistema SHALL usar Near Mint como condição padrão; a mesma impressão em foil, condição,
idioma ou local diferentes existe em itens distintos, e itens idênticos têm quantidades
somadas. (REQ-COL-02 · RN-COL-02)

#### Scenario: Mesma impressão, atributos diferentes

- **Dado** uma impressão já registrada como não-foil
- **Quando** o usuário adiciona a mesma impressão como foil
- **Então** um item distinto é criado, sem somar quantidades

### Requirement: Preço pago não é guardado [MVP]

O sistema SHALL NOT ter campo de preço de compra em nenhum item, tela, importação ou
exportação. (REQ-COL-03 · RN-COL-03 · CA-COL-03)

#### Scenario: Nenhum preço pago em lugar nenhum

- **Dada** a coleção com itens registrados
- **Quando** o usuário abre qualquer tela, relatório ou exportação
- **Então** nenhum campo ou valor de preço pago aparece

### Requirement: Quantidade nunca negativa; redução abaixo do alocado avisa sem bloquear [MVP]

O sistema SHALL manter a quantidade sempre maior ou igual a zero; ao reduzir abaixo do total
alocado a decks, avisa quais decks serão afetados, mas salva a alteração mesmo assim.
(REQ-COL-04 · RN-COL-04 · CA-COL-01)

#### Scenario: Reduzir quantidade abaixo do alocado

- **Dado** um item com quantidade 3 e 2 cópias alocadas a um deck
- **Quando** o usuário reduz a quantidade para 1
- **Então** o sistema avisa quais decks ficam com alocação acima do possuído e, mesmo assim, salva a alteração

### Requirement: Remover item com alocações exige confirmação e remove as alocações [MVP]

O sistema SHALL exigir confirmação para remover um item com alocações; confirmada a remoção,
as alocações correspondentes são removidas. (REQ-COL-05 · RN-COL-05)

#### Scenario: Remover item alocado

- **Dado** um item alocado a um deck
- **Quando** o usuário confirma a remoção do item
- **Então** as alocações correspondentes são removidas junto com o item

### Requirement: Local de guarda do usuário; deck tem prioridade de exibição [MVP]

O sistema SHALL registrar o local de guarda como texto/classificação do próprio usuário;
quando a cópia está alocada a um deck, o deck é o local exibido com prioridade.
(REQ-COL-06 · HU-COL-04 · RN-COL-06 · CA-COL-02)

#### Scenario: Carta alocada mostra o deck como local

- **Dada** uma carta alocada ao deck "World Shaper"
- **Quando** o usuário abre seu detalhe
- **Então** vê o nome desse deck como seu local

### Requirement: Imagem oficial em alta qualidade, com fallback de idioma [MVP]

O sistema SHALL exibir toda carta com a imagem oficial em alta qualidade (Scryfall, ou
Moxfield como alternativa), referenciada pelo `scryfall_id`; sem imagem no idioma da cópia,
exibe a imagem em inglês da mesma impressão. (REQ-COL-07 · RN-COL-07)

#### Scenario: Imagem em português indisponível

- **Dada** uma cópia em português sem imagem nesse idioma
- **Quando** o usuário abre o detalhe da carta
- **Então** vê a imagem em inglês da mesma impressão, com nome e dados em português

### Requirement: Coleção privada por padrão [MVP]

O sistema SHALL manter a coleção privada por padrão; sem amizade aceita e liberação explícita,
outro usuário não vê nada. (REQ-COL-08 · RN-COL-08)

#### Scenario: Coleção não liberada

- **Dada** uma coleção sem liberação explícita
- **Quando** outro usuário tenta acessá-la
- **Então** ele não vê nenhuma carta da coleção
