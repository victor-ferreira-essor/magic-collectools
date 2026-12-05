# Spec: search — Busca global e busca na coleção

## Purpose

Definir a busca em todo o universo de cartas de Magic (via Scryfall), a adição de cartas a
partir do resultado e o modo restrito à coleção do usuário — inclusive offline. Fonte: PDF
cap. 8 (HU-BUS-01..03, RN-BUS-01..06, CA-BUS-01..04).

## Requirements

### Requirement: Busca global em todo o universo de cartas [MVP]

- **ID:** REQ-BUS-01
- **Rastreabilidade:** HU-BUS-01 · RN-BUS-01
- **Texto:** O sistema SHALL consultar, na busca global, a base completa de cartas (fonte:
  Scryfall), sem se limitar às cartas do usuário.
- **Scenario:** Buscar carta que o usuário não tem
  - **Dado** um usuário buscando uma carta que não possui
  - **Quando** ele executa a busca global
  - **Então** a carta aparece nos resultados

### Requirement: Filtros da busca global no MVP [MVP]

- **ID:** REQ-BUS-02
- **Rastreabilidade:** RN-BUS-02 · CA-BUS-01
- **Texto:** O sistema SHALL oferecer na busca global os filtros de nome, edição, tipo, cor,
  custo de mana e raridade. WHEN vários filtros são combinados, THEN os resultados atendem
  a todos eles.
- **Scenario:** Filtros combinados
  - **Dada** a busca global filtrada por edição, cor e raridade
  - **Quando** o usuário confirma os filtros
  - **Então** vê apenas cartas que atendem a todos eles

### Requirement: Adicionar à coleção e/ou a um deck a partir da busca [MVP]

- **ID:** REQ-BUS-03
- **Rastreabilidade:** HU-BUS-02 · RN-BUS-03 · CA-BUS-02
- **Texto:** O sistema SHALL permitir, a partir de um resultado da busca, adicionar a carta
  à coleção e/ou a um deck, escolhendo impressão, quantidade, foil, condição e idioma no
  próprio fluxo de adição. WHEN a adição é a um deck, THEN valem a alocação por quantidade
  com aviso, sem bloqueio (REQ-DEC-03 e REQ-DEC-04).
- **Scenario:** Adicionar ao deck a partir da busca
  - **Dado** um resultado da busca global
  - **Quando** o usuário escolhe "adicionar ao deck" e informa a quantidade
  - **Então** a carta entra na coleção (se ainda não estava) e fica alocada ao deck; se não houver cópias livres, o aviso de REQ-DEC-04 é exibido, sem bloquear

### Requirement: Modo "só na minha coleção" [MVP]

- **ID:** REQ-BUS-04
- **Rastreabilidade:** HU-BUS-03 · RN-BUS-04 · CA-BUS-03
- **Texto:** O sistema SHALL oferecer um modo de busca restrito à coleção do usuário, com a
  mesma interface de busca. WHEN o modo está ativo, THEN nenhum resultado pode ser uma carta
  que o usuário não possui; os resultados trazem os atributos do item (quantidade, foil,
  local, decks).
- **Scenario:** Busca só na coleção
  - **Dado** o modo "só na minha coleção" ativo
  - **Quando** o usuário busca uma carta
  - **Então** nenhum resultado é uma carta que ele não possui

### Requirement: Busca na coleção funciona offline [MVP]

- **ID:** REQ-BUS-05
- **Rastreabilidade:** RN-BUS-05 · REQ-PLA-04
- **Texto:** O sistema SHALL executar a busca dentro da coleção em modo offline a partir dos
  dados sincronizados localmente, incluindo as informações das cartas.
- **Scenario:** Busca offline
  - **Dado** o aparelho offline com a coleção sincronizada
  - **Quando** o usuário busca uma carta na coleção
  - **Então** os resultados vêm dos dados locais, com as informações das cartas

### Requirement: Resultado mostra o que o usuário já possui [MVP]

- **ID:** REQ-BUS-06
- **Rastreabilidade:** RN-BUS-06 · CA-BUS-04
- **Texto:** O sistema SHALL indicar nos resultados da busca global o que o usuário já
  possui. WHEN ele já tem aquela impressão, THEN a busca indica a quantidade em coleção e
  em quais decks ela está.
- **Scenario:** Carta já possuída na busca global
  - **Dada** uma carta que o usuário possui em 2 cópias, uma delas em um deck
  - **Quando** ela aparece na busca global
  - **Então** o resultado mostra "2 na coleção · 1 em [nome do deck]"
