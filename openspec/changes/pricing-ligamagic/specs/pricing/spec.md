# Delta: pricing (change pricing-ligamagic)

## ADDED Requirements

### Requirement: LigaMagic como fonte principal de preço, em R$ [MVP]

O sistema SHALL exibir o preço atual de cada carta na LigaMagic, sempre em R$. (REQ-PRE-01
· HU-PRE-01 · RN-PRE-01)

#### Scenario: Preço por carta

- **Dada** uma carta com preço na LigaMagic
- **Quando** o usuário abre seu detalhe
- **Então** vê o preço atual em R$

### Requirement: Adaptador isolado — LigaMagic sem API pública oficial [MVP]

O sistema SHALL obter o preço por um adaptador isolado, com interface própria; se a forma de
consulta mudar ou for bloqueada, só o adaptador muda. (REQ-PRE-02 · RN-PRE-02)

#### Scenario: Consulta muda ou é bloqueada

- **Dada** uma mudança na forma de consulta à LigaMagic
- **Quando** o adaptador é atualizado
- **Então** o restante do sistema continua funcionando com o último preço em cache

### Requirement: Scryfall como fallback de preço [MVP]

O sistema SHALL usar o Scryfall como fallback quando a LigaMagic não responder ou não tiver a
carta. (REQ-PRE-03 · RN-PRE-03)

#### Scenario: LigaMagic sem a carta

- **Dada** uma carta sem preço na LigaMagic
- **Quando** o preço é consultado
- **Então** o sistema usa o preço do Scryfall como fallback

### Requirement: Falha na atualização exibe o último preço em cache, com sua data [MVP]

O sistema SHALL exibir, se a atualização falhar, o último preço em cache, identificado com
sua data original — nunca como se fosse de hoje. (REQ-PRE-04 · RN-PRE-04 · CA-PRE-01)

#### Scenario: Consulta de hoje falha

- **Dada** uma carta com preço em cache de ontem
- **Quando** a consulta de hoje à LigaMagic falha
- **Então** a carta exibe o preço de ontem com a data de ontem e a fonte LigaMagic

### Requirement: Totais da coleção e do deck; cartas sem preço contadas à parte [MVP]

O sistema SHALL calcular o total da coleção como a soma de (preço atual × quantidade) e o de
um deck como a mesma soma restrita às quantidades alocadas; cartas sem preço são excluídas da
soma e contadas à parte. (REQ-PRE-05 · HU-PRE-02 · RN-PRE-05 · CA-PRE-02)

#### Scenario: Total com cartas sem preço

- **Dada** uma coleção com 642 cartas, 10 delas sem preço
- **Quando** o usuário abre o total
- **Então** vê a soma das 632 precificadas e o aviso de 10 cartas sem preço

### Requirement: Sem alertas de preço em nenhuma fase [MVP]

O sistema SHALL NOT enviar alerta ou notificação sobre variação de preço em nenhuma fase do
projeto. (REQ-PRE-06 · RN-PRE-06)

#### Scenario: Variação de preço sem alerta

- **Dada** uma variação no preço de uma carta
- **Quando** o preço é atualizado
- **Então** nenhum alerta ou notificação é enviado

### Requirement: Sem histórico de preços no MVP — só o preço atual [MVP]

O sistema SHALL guardar, no MVP, apenas o preço atual (com sua data). (REQ-PRE-07 ·
RN-PRE-07)

#### Scenario: Apenas preço atual no MVP

- **Dada** uma carta com preço atualizado
- **Quando** o usuário consulta o preço
- **Então** vê apenas o preço atual com sua data, sem série histórica

### Requirement: Preços offline são os do último cache, com data visível [MVP]

O sistema SHALL exibir, em modo offline, os últimos preços em cache, com suas datas; nenhum
preço é buscado ou "estimado" offline. (REQ-PRE-08 · RN-PRE-08)

#### Scenario: Preço offline

- **Dado** o aparelho offline
- **Quando** o usuário abre o detalhe de uma carta
- **Então** vê o último preço em cache com sua data

### Requirement: Toda exibição de preço mostra data e fonte; valor representativo documentado [MVP]

O sistema SHALL mostrar, em toda exibição de preço, data e fonte; quando a fonte oferecer
mais de uma oferta, o adaptador documenta qual valor representa o preço exibido.
(REQ-PRE-09 · HU-PRE-03 · RN-PRE-09)

#### Scenario: Preço com data e fonte

- **Dada** uma carta com preço exibido
- **Quando** o usuário vê o preço
- **Então** vê também a data da consulta e a fonte (LigaMagic ou Scryfall)
