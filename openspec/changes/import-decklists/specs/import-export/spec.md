# Delta: import-export (change import-decklists)

> Delta sobre a spec `import-export` criada na change `import-manabox-csv`. Os requisitos
> REQ-IMP-03, REQ-IMP-04 e REQ-IMP-05 já existem e se aplicam também a esta change.

## ADDED Requirements

### Requirement: Importação de listas de decks entra no MVP [MVP]

O sistema SHALL importar listas prontas de decks nos formatos de Moxfield, Archidekt,
Manabox ou texto puro; o deck é criado com o formato escolhido e cada carta é marcada como
possuída/alocada ou faltante. (REQ-IMP-02 · HU-IMP-02 · RN-IMP-02 · CA-IMP-02)

#### Scenario: Lista em texto puro

- **Dada** uma lista de deck em texto puro colada na importação
- **Quando** o usuário confirma
- **Então** o deck é criado com o formato escolhido e cada carta é marcada como possuída/alocada ou faltante
