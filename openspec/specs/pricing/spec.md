# Spec: pricing — Preços (LigaMagic em R$)

## Purpose

Definir o preço atual de cada carta em reais, com fonte e data, o valor total da coleção e de
cada deck, e o comportamento de cache e fallback. Não há alertas de preço nem histórico no
MVP; preço pago não é guardado em lugar nenhum. Fonte: PDF cap. 9 (HU-PRE-01..03,
RN-PRE-01..09, CA-PRE-01..03) e cap. 14.5 (RN-FUT-11, histórico).

## Requirements

### Requirement: LigaMagic como fonte principal de preço, em R$ [MVP]

- **ID:** REQ-PRE-01
- **Rastreabilidade:** HU-PRE-01 · RN-PRE-01
- **Texto:** O sistema SHALL exibir o preço atual de cada carta na LigaMagic, sempre em R$.
- **Scenario:** Preço por carta
  - **Dada** uma carta com preço na LigaMagic
  - **Quando** o usuário abre seu detalhe
  - **Então** vê o preço atual em R$

### Requirement: Adaptador isolado — LigaMagic sem API pública oficial [MVP]

- **ID:** REQ-PRE-02
- **Rastreabilidade:** RN-PRE-02 · REQ-INF-06
- **Texto:** O sistema SHALL obter o preço por um adaptador isolado, com interface própria.
  WHEN a forma de consulta mudar ou for bloqueada, THEN só o adaptador muda, e o restante
  do sistema continua funcionando com o último preço em cache. A LigaMagic não possui API
  pública oficial.
- **Scenario:** Consulta muda ou é bloqueada
  - **Dada** uma mudança na forma de consulta à LigaMagic
  - **Quando** o adaptador é atualizado
  - **Então** o restante do sistema continua funcionando com o último preço em cache

### Requirement: Scryfall como fallback de preço [MVP]

- **ID:** REQ-PRE-03
- **Rastreabilidade:** RN-PRE-03
- **Texto:** O sistema SHALL usar o Scryfall como fallback quando a LigaMagic não responder
  ou não tiver a carta.
- **Scenario:** LigaMagic sem a carta
  - **Dada** uma carta sem preço na LigaMagic
  - **Quando** o preço é consultado
  - **Então** o sistema usa o preço do Scryfall como fallback

### Requirement: Falha na atualização exibe o último preço em cache, com sua data [MVP]

- **ID:** REQ-PRE-04
- **Rastreabilidade:** RN-PRE-04 · CA-PRE-01
- **Texto:** O sistema SHALL exibir, se a atualização de um preço falhar, o último preço em
  cache, identificado com sua data original — nunca como se fosse de hoje.
- **Scenario:** Consulta de hoje falha
  - **Dada** uma carta com preço em cache de ontem
  - **Quando** a consulta de hoje à LigaMagic falha
  - **Então** a carta exibe o preço de ontem com a data de ontem e a fonte LigaMagic

### Requirement: Totais da coleção e do deck; cartas sem preço contadas à parte [MVP]

- **ID:** REQ-PRE-05
- **Rastreabilidade:** HU-PRE-02 · RN-PRE-05 · CA-PRE-02
- **Texto:** O sistema SHALL calcular o valor total da coleção como a soma de (preço atual ×
  quantidade) de todos os itens, e o valor de um deck como a mesma soma restrita às
  quantidades alocadas a ele. WHEN uma carta não tem preço disponível, THEN ela é excluída
  da soma e contada à parte ("X cartas sem preço"), para o total nunca parecer completo
  quando não é.
- **Scenario:** Total com cartas sem preço
  - **Dada** uma coleção com 642 cartas, 10 delas sem preço
  - **Quando** o usuário abre o total
  - **Então** vê a soma das 632 precificadas e o aviso de 10 cartas sem preço

### Requirement: Sem alertas de preço em nenhuma fase [MVP]

- **ID:** REQ-PRE-06
- **Rastreabilidade:** RN-PRE-06
- **Texto:** O sistema SHALL NOT enviar alerta ou notificação sobre variação de preço em
  nenhuma fase do projeto: sem notificações, e-mails ou avisos de variação.
- **Scenario:** Variação de preço sem alerta
  - **Dada** uma variação no preço de uma carta
  - **Quando** o preço é atualizado
  - **Então** nenhum alerta ou notificação é enviado

### Requirement: Sem histórico de preços no MVP — só o preço atual [MVP]

- **ID:** REQ-PRE-07
- **Rastreabilidade:** RN-PRE-07
- **Texto:** O sistema SHALL guardar, no MVP, apenas o preço atual (com sua data). Histórico
  de preços é funcionalidade futura (REQ-PRE-10).
- **Scenario:** Apenas preço atual no MVP
  - **Dada** uma carta com preço atualizado
  - **Quando** o usuário consulta o preço
  - **Então** vê apenas o preço atual com sua data, sem série histórica

### Requirement: Preços offline são os do último cache, com data visível [MVP]

- **ID:** REQ-PRE-08
- **Rastreabilidade:** RN-PRE-08
- **Texto:** O sistema SHALL exibir, em modo offline, os últimos preços em cache, com suas
  datas. WHEN a conexão volta, THEN a atualização acontece. Nenhum preço é buscado ou
  "estimado" offline.
- **Scenario:** Preço offline
  - **Dado** o aparelho offline
  - **Quando** o usuário abre o detalhe de uma carta
  - **Então** vê o último preço em cache com sua data

### Requirement: Toda exibição de preço mostra data e fonte; valor representativo documentado [MVP]

- **ID:** REQ-PRE-09
- **Rastreabilidade:** HU-PRE-03 · RN-PRE-09
- **Texto:** O sistema SHALL mostrar, em toda exibição de preço, data e fonte. WHEN a fonte
  oferecer mais de uma oferta para a mesma impressão, THEN o adaptador deve documentar, em
  sua change, qual valor representa o preço exibido, de forma consistente para todas as
  cartas. O conceito de "preço médio" pedido originalmente é atendido pelo preço atual de
  mercado da impressão correspondente.
- **Scenario:** Preço com data e fonte
  - **Dada** uma carta com preço exibido
  - **Quando** o usuário vê o preço
  - **Então** vê também a data da consulta e a fonte (LigaMagic ou Scryfall)

### Requirement: Histórico de preços [Pós-MVP]

- **ID:** REQ-PRE-10
- **Rastreabilidade:** RN-FUT-11
- **Texto:** O sistema SHALL guardar, no app final, a série de preços coletados nas
  atualizações diárias, permitindo ver a evolução do valor de uma carta e da coleção. Mesmo
  com histórico, alertas continuam fora do escopo (REQ-PRE-06).
- **Scenario:** Evolução do valor
  - **Dada** uma carta com preços coletados ao longo dos dias
  - **Quando** o usuário abre o histórico
  - **Então** vê a evolução do valor da carta, sem nenhum alerta de variação
