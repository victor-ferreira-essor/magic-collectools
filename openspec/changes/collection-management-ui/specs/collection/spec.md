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

O sistema SHALL permitir selecionar vários itens da coleção e mudar o local de guarda de todos para uma mesma caixa ou pasta, ou deixá-los sem local. A edição em lote SHALL se limitar ao local: não oferece mudar quantidade, acabamento, condição ou idioma, nem remover itens. WHEN a mudança deixa itens idênticos, THEN eles se tornam um só, com quantidades e alocações somadas, e o usuário é avisado (REQ-COL-10); nenhuma cópia se perde. WHEN algum item ou o local de destino não puder ser usado, THEN nenhum item do lote muda. Este comportamento acrescenta edição em lote ao escopo existente de coleção.

- **ID:** REQ-COL-13
- **Rastreabilidade:** RN-COL-02 · RN-COL-06 · decisão do dono do projeto em 22/12/2026 (acréscimo ao escopo)

#### Scenario: Mover itens selecionados para outra pasta

- **Dado** um usuário que selecionou vários itens da coleção
- **Quando** escolhe uma caixa ou pasta de destino e confirma
- **Então** todos os itens selecionados passam a usar esse local e os demais atributos permanecem iguais

#### Scenario: Deixar itens selecionados sem local

- **Dado** um usuário que selecionou vários itens guardados em caixas ou pastas
- **Quando** escolhe "Sem local" e confirma
- **Então** os itens continuam na coleção, sem local de guarda

#### Scenario: Itens que ficam idênticos ao mudar de local

- **Dados** três itens iguais em tudo, menos no local, com 1, 2 e 3 cópias
- **Quando** o usuário move os três para o mesmo local
- **Então** resta um item com 6 cópias e as alocações somadas, e o sistema avisa que os itens foram juntados

#### Scenario: Edição em lote sem internet

- **Dado** o aparelho sem internet
- **Quando** o usuário tenta mudar o local de vários itens
- **Então** a ação está indisponível ou sinalizada como "requer conexão", conforme REQ-PLA-04

#### Scenario: Deck continua prioritário como local exibido

- **Dado** um item selecionado que está alocado a um deck
- **Quando** o usuário altera seu local de guarda em lote
- **Então** o detalhe continua exibindo o deck como local prioritário, conforme REQ-COL-06
