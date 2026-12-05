# Spec: decks — Decks e alocação de cartas

## Purpose

Definir a criação de decks de diversos formatos (com comandante em Commander), a alocação de
cartas por quantidade e a visão de em quais decks cada carta está. A regra central: alocação
com **aviso e sem bloqueio** — não reutilizar a mesma carta física entre decks é hábito
pessoal do Victor, **não** é restrição do app. Fonte: PDF cap. 6 (HU-DEC-01..04,
RN-DEC-01..08, CA-DEC-01..03) e cap. 14.4 (RN-FUT-09..10, cartas faltando).

## Requirements

### Requirement: Criar deck com nome e formato [MVP]

- **ID:** REQ-DEC-01
- **Rastreabilidade:** HU-DEC-01 · RN-DEC-01
- **Texto:** O sistema SHALL permitir criar um deck informando nome e formato. WHEN o deck é
  criado, THEN o formato é um atributo do deck, não uma suposição do sistema.
- **Scenario:** Criar deck de formato informado
  - **Dado** um usuário criando um deck
  - **Quando** ele informa nome e formato
  - **Então** o deck é criado com o formato especificado

### Requirement: Designar comandante em decks Commander [MVP]

- **ID:** REQ-DEC-02
- **Rastreabilidade:** HU-DEC-02 · RN-DEC-02 · CA-DEC-02
- **Texto:** O sistema SHALL permitir designar uma carta do deck como comandante em decks de
  formato Commander. WHEN o comandante é designado, THEN a designação é visível no detalhe
  do deck.
- **Scenario:** Designar comandante
  - **Dado** um deck Commander recém-criado
  - **Quando** o usuário designa o comandante a partir das cartas do deck
  - **Então** o detalhe do deck passa a exibir essa carta como comandante

### Requirement: Alocação por quantidade, com aviso e sem bloqueio [MVP]

- **ID:** REQ-DEC-03
- **Rastreabilidade:** HU-DEC-03 · RN-DEC-03
- **Texto:** O sistema SHALL permitir alocar cartas a decks por quantidade. WHEN a mesma
  carta é adicionada a decks diferentes mesmo quando o usuário só tem 1 cópia — ou nenhuma
  cópia livre — dela, THEN a alocação é permitida; a soma alocada pode, portanto, superar a
  quantidade possuída.
- **Scenario:** Mesma carta em dois decks com 1 cópia
  - **Dado** um item com apenas 1 cópia, já presente em um deck
  - **Quando** o usuário adiciona a mesma carta a um segundo deck
  - **Então** o sistema mostra um aviso nomeando o primeiro deck e, mesmo assim, grava a carta no segundo deck

### Requirement: Aviso de alocação mostra posses, alocações e os outros decks [MVP]

- **ID:** REQ-DEC-04
- **Rastreabilidade:** RN-DEC-04 · CA-DEC-01
- **Texto:** O sistema SHALL exibir um aviso ao adicionar a um deck uma carta sem cópias
  livres, mostrando quanto o usuário possui, quanto já está alocado e em qual(is) outro(s)
  deck(s) essa carta já está presente. WHEN o aviso é exibido, THEN a alocação é concluída
  e o usuário continua gerenciando os decks normalmente.
- **Scenario:** Aviso com o nome do outro deck
  - **Dado** um item com apenas 1 cópia, já presente em um deck
  - **Quando** o usuário adiciona a mesma carta a um segundo deck
  - **Então** o sistema mostra um aviso nomeando o primeiro deck e, mesmo assim, grava a carta no segundo deck

### Requirement: Não reutilizar carta física entre decks não é regra do sistema [MVP]

- **ID:** REQ-DEC-05
- **Rastreabilidade:** RN-DEC-05
- **Texto:** O sistema SHALL NOT impedir, por motivo de reutilização da mesma carta física,
  que a mesma carta esteja em vários decks ao mesmo tempo. Não reutilizar a mesma carta
  física entre decks é um hábito pessoal do dono do produto, não uma regra do sistema.
- **Scenario:** Hábito pessoal não vira bloqueio
  - **Dada** uma carta já presente em um deck
  - **Quando** o usuário a adiciona a outro deck
  - **Então** o sistema não impede a alocação por esse motivo

### Requirement: Ver em quais decks uma carta está [MVP]

- **ID:** REQ-DEC-06
- **Rastreabilidade:** HU-DEC-04 · CA-DEC-03
- **Texto:** O sistema SHALL mostrar, a partir de uma carta, em quais decks ela está, com as
  quantidades em cada um. WHEN o usuário abre uma carta presente em dois decks, THEN ele vê
  os dois decks listados com as quantidades em cada um.
- **Scenario:** Carta em dois decks
  - **Dada** uma carta presente em dois decks
  - **Quando** o usuário abre a carta
  - **Então** vê os dois decks listados com as quantidades em cada um

### Requirement: Valor total estimado de cada deck [MVP]

- **ID:** REQ-DEC-07
- **Rastreabilidade:** RN-DEC-06
- **Texto:** O sistema SHALL exibir em cada deck seu valor total estimado, calculado pelos
  preços atuais das cartas alocadas (ver spec `pricing`).
- **Scenario:** Total do deck
  - **Dado** um deck com cartas alocadas e preços atuais
  - **Quando** o usuário abre o detalhe do deck
  - **Então** vê o valor total estimado do deck

### Requirement: Decks privados por padrão; excluir deck desaloca sem excluir itens [MVP]

- **ID:** REQ-DEC-08
- **Rastreabilidade:** RN-DEC-07 · RN-DEC-08
- **Texto:** O sistema SHALL manter decks privados por padrão e liberados para amigos
  individualmente, deck a deck (ver spec `friends-privacy`). WHEN um deck é excluído, THEN
  suas cartas são desalocadas — voltam a estar apenas na coleção, no local de guarda
  registrado — sem excluir os itens da coleção.
- **Scenario:** Excluir deck preserva a coleção
  - **Dado** um deck com cartas alocadas
  - **Quando** o usuário exclui o deck
  - **Então** as cartas voltam a estar apenas na coleção e nenhum item é excluído

### Requirement: Cartas faltando para completar um deck [Pós-MVP]

- **ID:** REQ-DEC-09
- **Rastreabilidade:** RN-FUT-09 · RN-FUT-10
- **Texto:** O sistema SHALL comparar uma lista de deck desejada com a coleção e mostrar o
  que falta, carta a carta, considerando, como informação, as cópias já presentes em outros
  decks — sem que isso bloqueie montar ou gerenciar o deck desejado. WHEN o usuário quiser,
  THEN a visão de faltantes pode alimentar a wishlist (ver spec `wishlist`).
- **Scenario:** Visão de faltantes sem bloqueio
  - **Dada** uma lista de deck desejada
  - **Quando** o usuário abre a visão de cartas faltando
  - **Então** vê o que falta, carta a carta, e continua podendo montar e gerenciar o deck
