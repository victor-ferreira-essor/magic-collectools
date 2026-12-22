# Delta: card-comparison (change global-search)

## ADDED Requirements

### Requirement: Comparar qualquer carta existente [MVP]

O sistema SHALL permitir escolher, ao adicionar uma carta à comparação, entre "apenas da minha
coleção" e qualquer carta existente. WHEN a origem é qualquer carta, THEN a busca segue as regras da
busca global.

- **ID:** REQ-CMP-06
- **Rastreabilidade:** decisão do dono do projeto em 22/12/2026 · REQ-BUS-01

#### Scenario: Comparar com uma carta que não possui

- **Dada** uma comparação com uma carta da coleção
- **Quando** o usuário escolhe buscar em todas as cartas e adiciona uma que não possui
- **Então** vê as duas lado a lado, com zero cópias na segunda
