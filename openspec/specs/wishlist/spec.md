# Spec: wishlist — Lista de desejos

## Purpose

Definir a wishlist de cartas que o usuário ainda não possui, com preço atual e integração
com aquisição e com a visão de cartas faltando. Funcionalidade futura, fora do MVP. Fonte:
PDF cap. 14.1 (RN-FUT-01..03).

## Requirements

### Requirement: Wishlist de cartas ainda não possuídas [Pós-MVP]

- **ID:** REQ-WIS-01
- **Rastreabilidade:** RN-FUT-01
- **Texto:** O sistema SHALL permitir manter uma wishlist de cartas que o usuário ainda não
  possui, com a mesma busca global como porta de entrada.
- **Scenario:** Adicionar carta à wishlist
  - **Dada** uma carta encontrada na busca global que o usuário não possui
  - **Quando** ele a adiciona à wishlist
  - **Então** a carta passa a constar na wishlist

### Requirement: Itens da wishlist exibem preço atual [Pós-MVP]

- **ID:** REQ-WIS-02
- **Rastreabilidade:** RN-FUT-02 · REQ-PRE-01 · REQ-PRE-09
- **Texto:** O sistema SHALL exibir nos itens da wishlist o preço atual, pelas mesmas regras
  da spec `pricing` (fonte, data, cache, sem alertas de preço).
- **Scenario:** Preço na wishlist
  - **Dado** um item da wishlist com preço atual
  - **Quando** o usuário abre a wishlist
  - **Então** vê o preço atual com fonte e data, sem alertas

### Requirement: Aquisição marca ou remove o item da wishlist [Pós-MVP]

- **ID:** REQ-WIS-03
- **Rastreabilidade:** RN-FUT-03
- **Texto:** O sistema SHALL, ao adquirir uma carta da wishlist (por cadastro, scan ou
  importação), marcar ou remover o item correspondente da wishlist, conforme escolha do
  usuário.
- **Scenario:** Carta adquirida sai da wishlist
  - **Dada** uma carta na wishlist
  - **Quando** o usuário a adquire por scan
  - **Então** o item é marcado ou removido da wishlist, conforme sua escolha
