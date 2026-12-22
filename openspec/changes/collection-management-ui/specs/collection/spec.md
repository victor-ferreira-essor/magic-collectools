# Delta: collection (change collection-management-ui)

## ADDED Requirements

### Requirement: Selecionar uma carta e consultar seu detalhe no PC [MVP]

No PC, o sistema SHALL manter a lista ou galeria da coleção visível e apresentar o detalhe do item selecionado em um painel ao lado, sem substituir a coleção.

- **ID:** REQ-COL-11
- **Rastreabilidade:** HU-COL-02 · HU-COL-03 · decisão do dono do projeto em 22/12/2026

#### Scenario: Consultar carta sem sair da coleção no PC

- **Dado** um usuário vendo a coleção no PC
- **Quando** ele seleciona um item da lista ou galeria
- **Então** o detalhe do item aparece ao lado e a coleção permanece visível

### Requirement: Abrir o detalhe completo da carta no celular [MVP]

No celular, o sistema SHALL abrir um painel rápido ao tocar em uma carta e oferecer a ação “Ver carta” para mostrar seu detalhe completo, com a imagem oficial em destaque e os atributos da cópia.

- **ID:** REQ-COL-12
- **Rastreabilidade:** HU-COL-01..04 · RN-COL-01 · RN-COL-06 · RN-COL-07 · CA-COL-02 · decisão do dono do projeto em 22/12/2026

#### Scenario: Abrir o detalhe completo pelo painel rápido

- **Dado** um usuário com o painel rápido de uma carta aberto no celular
- **Quando** ele escolhe “Ver carta”
- **Então** vê a imagem oficial em destaque e os dados da cópia, incluindo edição, acabamento, condição, idioma, quantidade e local de guarda

#### Scenario: Preço disponível no detalhe completo

- **Dado** uma carta com preço disponível pela capacidade de preços
- **Quando** o usuário abre seu detalhe completo
- **Então** vê o preço acompanhado da fonte e da data, conforme REQ-PRE-09

#### Scenario: Imagem localizada indisponível

- **Dado** uma cópia cujo idioma não tem imagem própria
- **Quando** o usuário abre seu detalhe completo
- **Então** vê a imagem oficial em inglês da mesma impressão, conforme REQ-COL-07

### Requirement: Alterar em lote somente o local de guarda [MVP]

O sistema SHALL permitir selecionar vários itens da coleção e alterar o local de guarda deles para uma mesma caixa ou pasta, sem alterar quantidade, acabamento, condição, idioma ou remover itens. Este comportamento acrescenta edição em lote ao escopo existente de coleção.

- **ID:** REQ-COL-13
- **Rastreabilidade:** RN-COL-06 · decisão do dono do projeto em 22/12/2026 (acréscimo ao escopo)

#### Scenario: Mover itens selecionados para outra pasta

- **Dado** um usuário que selecionou vários itens da coleção
- **Quando** escolhe uma caixa ou pasta de destino e confirma
- **Então** todos os itens selecionados passam a usar esse local e os demais atributos permanecem iguais

#### Scenario: Deck continua prioritário como local exibido

- **Dado** um item selecionado que está alocado a um deck
- **Quando** o usuário altera seu local de guarda em lote
- **Então** o detalhe continua exibindo o deck como local prioritário, conforme REQ-COL-06
