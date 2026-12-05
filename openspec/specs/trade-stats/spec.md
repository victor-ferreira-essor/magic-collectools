# Spec: trade-stats — Lista de trocas/vendas e estatísticas

## Purpose

Definir a lista de itens disponíveis para troca ou venda e as visões agregadas da coleção
(valor por cor, por edição e por formato de deck, cartas mais caras). Funcionalidades
futuras, fora do MVP. A negociação em si acontece fora do app — não há chat nem proposta
interna. Fonte: PDF cap. 14.2 e 14.3 (RN-FUT-04..08).

## Requirements

### Requirement: Marcar itens como disponíveis para troca ou venda [Pós-MVP]

- **ID:** REQ-TRA-01
- **Rastreabilidade:** RN-FUT-04
- **Texto:** O sistema SHALL permitir marcar itens da coleção como disponíveis para troca ou
  venda, em lista separada da coleção geral.
- **Scenario:** Item na lista de trocas
  - **Dado** um item da coleção
  - **Quando** o usuário o marca como disponível para troca
  - **Então** o item aparece na lista de trocas/vendas, separada da coleção geral

### Requirement: Lista de trocas/vendas respeita a privacidade [Pós-MVP]

- **ID:** REQ-TRA-02
- **Rastreabilidade:** RN-FUT-05 · REQ-AMI-02 · REQ-AMI-03
- **Texto:** O sistema SHALL mostrar a lista de trocas/vendas somente a amigos com acesso à
  coleção, respeitando a privacidade da spec `friends-privacy`.
- **Scenario:** Lista visível só para amigos com acesso
  - **Dada** uma lista de trocas/vendas
  - **Quando** um amigo sem acesso à coleção tenta vê-la
  - **Então** ele não vê a lista

### Requirement: Negociação acontece fora do app [Pós-MVP]

- **ID:** REQ-TRA-03
- **Rastreabilidade:** RN-FUT-06
- **Texto:** O sistema SHALL NOT oferecer chat nem proposta interna de troca. WHEN uma troca
  é negociada, THEN a negociação acontece fora do app.
- **Scenario:** Sem negociação interna
  - **Dada** uma lista de trocas/vendas
  - **Quando** o usuário quer negociar um item
  - **Então** não há chat nem proposta interna para isso

### Requirement: Visões agregadas da coleção [Pós-MVP]

- **ID:** REQ-TRA-04
- **Rastreabilidade:** RN-FUT-07
- **Texto:** O sistema SHALL oferecer visões agregadas da coleção: valor por cor, por edição
  e por formato de deck, e a lista das cartas mais caras, sempre a partir dos preços atuais
  em cache.
- **Scenario:** Valor por cor
  - **Dada** uma coleção com preços atuais em cache
  - **Quando** o usuário abre as estatísticas
  - **Então** vê o valor por cor, por edição, por formato de deck e as cartas mais caras

### Requirement: Estatísticas mostram data dos preços e cartas sem preço [Pós-MVP]

- **ID:** REQ-TRA-05
- **Rastreabilidade:** RN-FUT-08 · REQ-PRE-05
- **Texto:** O sistema SHALL deixar explícitas, nas estatísticas, a data dos preços usados e
  a quantidade de cartas sem preço, como em REQ-PRE-05.
- **Scenario:** Estatísticas com data e sem preço
  - **Dadas** estatísticas calculadas com preços de uma data e cartas sem preço
  - **Quando** o usuário abre as estatísticas
  - **Então** vê a data dos preços usados e a quantidade de cartas sem preço
