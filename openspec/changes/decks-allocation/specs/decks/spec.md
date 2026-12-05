# Delta: decks (change decks-allocation)

## ADDED Requirements

### Requirement: Criar deck com nome e formato [MVP]

O sistema SHALL permitir criar um deck informando nome e formato; o formato é um atributo do
deck, não uma suposição do sistema. (REQ-DEC-01 · HU-DEC-01 · RN-DEC-01)

#### Scenario: Criar deck de formato informado

- **Dado** um usuário criando um deck
- **Quando** ele informa nome e formato
- **Então** o deck é criado com o formato especificado

### Requirement: Designar comandante em decks Commander [MVP]

O sistema SHALL permitir designar uma carta do deck como comandante em decks de formato
Commander, visível no detalhe do deck. (REQ-DEC-02 · HU-DEC-02 · RN-DEC-02 · CA-DEC-02)

#### Scenario: Designar comandante

- **Dado** um deck Commander recém-criado
- **Quando** o usuário designa o comandante a partir das cartas do deck
- **Então** o detalhe do deck passa a exibir essa carta como comandante

### Requirement: Alocação por quantidade, com aviso e sem bloqueio [MVP]

O sistema SHALL permitir alocar cartas a decks por quantidade; a mesma carta pode ser
adicionada a decks diferentes mesmo quando o usuário só tem 1 cópia — ou nenhuma cópia livre.
A soma alocada pode superar a quantidade possuída. (REQ-DEC-03 · HU-DEC-03 · RN-DEC-03)

#### Scenario: Mesma carta em dois decks com 1 cópia

- **Dado** um item com apenas 1 cópia, já presente em um deck
- **Quando** o usuário adiciona a mesma carta a um segundo deck
- **Então** o sistema mostra um aviso nomeando o primeiro deck e, mesmo assim, grava a carta no segundo deck

### Requirement: Aviso de alocação mostra posses, alocações e os outros decks [MVP]

O sistema SHALL exibir, ao adicionar a um deck uma carta sem cópias livres, um aviso
mostrando quanto o usuário possui, quanto já está alocado e em qual(is) outro(s) deck(s) a
carta já está presente; o aviso não bloqueia: a alocação é concluída. (REQ-DEC-04 ·
RN-DEC-04 · CA-DEC-01)

#### Scenario: Aviso com o nome do outro deck

- **Dado** um item com apenas 1 cópia, já presente em um deck
- **Quando** o usuário adiciona a mesma carta a um segundo deck
- **Então** o sistema mostra um aviso nomeando o primeiro deck e, mesmo assim, grava a carta no segundo deck

### Requirement: Não reutilizar carta física entre decks não é regra do sistema [MVP]

O sistema SHALL NOT impedir, por motivo de reutilização da mesma carta física, que a mesma
carta esteja em vários decks ao mesmo tempo. Não reutilizar a mesma carta física entre decks
é um hábito pessoal do dono do produto, não uma regra do sistema. (REQ-DEC-05 · RN-DEC-05)

#### Scenario: Hábito pessoal não vira bloqueio

- **Dada** uma carta já presente em um deck
- **Quando** o usuário a adiciona a outro deck
- **Então** o sistema não impede a alocação por esse motivo

### Requirement: Ver em quais decks uma carta está [MVP]

O sistema SHALL mostrar, a partir de uma carta, em quais decks ela está, com as quantidades
em cada um. (REQ-DEC-06 · HU-DEC-04 · CA-DEC-03)

#### Scenario: Carta em dois decks

- **Dada** uma carta presente em dois decks
- **Quando** o usuário abre a carta
- **Então** vê os dois decks listados com as quantidades em cada um

### Requirement: Valor total estimado de cada deck [MVP]

O sistema SHALL exibir em cada deck seu valor total estimado, calculado pelos preços atuais
das cartas alocadas. (REQ-DEC-07 · RN-DEC-06)

#### Scenario: Total do deck

- **Dado** um deck com cartas alocadas e preços atuais
- **Quando** o usuário abre o detalhe do deck
- **Então** vê o valor total estimado do deck

### Requirement: Decks privados por padrão; excluir deck desaloca sem excluir itens [MVP]

O sistema SHALL manter decks privados por padrão e liberados para amigos individualmente,
deck a deck; ao excluir um deck, suas cartas são desalocadas sem excluir os itens da coleção.
(REQ-DEC-08 · RN-DEC-07/08)

#### Scenario: Excluir deck preserva a coleção

- **Dado** um deck com cartas alocadas
- **Quando** o usuário exclui o deck
- **Então** as cartas voltam a estar apenas na coleção e nenhum item é excluído
