# Proposta: collection-management-ui

## Por quê

O cadastro e a organização da coleção são centrais no PC e no celular, mas a interface atual ainda é um espaço reservado. Este recorte transforma a listagem em uma experiência de consulta e manutenção confortável em telas grandes e pequenas, sem alterar as regras dos itens já definidas.

## O que muda

- [MVP] Refinar a coleção para alternar entre lista e galeria; no PC, manter uma lista limpa com o detalhe do item selecionado ao lado.
- [MVP] No celular, abrir um painel rápido ao tocar em uma carta e oferecer “Ver carta” para acessar o detalhe completo, com a imagem oficial em destaque.
- [MVP] Dar acesso à edição individual e à edição em lote limitada à mudança do local de guarda (caixa, pasta ou "Sem local") dos itens selecionados.
- [MVP] Usar navegação fixa no rodapé do celular, com o acesso ao scan em posição central e em destaque. Enquanto o scan não existir, o botão avisa que ele ainda não está disponível.
- [MVP] No detalhe completo, mostrar os atributos da cópia, priorizar o deck como local quando houver alocação e exibir preço somente quando a capacidade de preços estiver disponível, sempre com fonte e data.
- Preservar a comparação definida em `card-comparison`; este trabalho não duplica nem altera seus requisitos.

## Capabilities

### Novas capacidades

Nenhuma.

### Capacidades modificadas

- `collection`: apresentar a coleção e os detalhes da carta nos layouts definidos e permitir alterar em lote somente o local de guarda.
- `platform`: definir a navegação fixa no rodapé em telas de celular, com o acesso ao scan em destaque no centro.

## Impacto

- Origem no PDF: cap. 5 · HU-COL-01..04 · RN-COL-01..08 · CA-COL-01..03; cap. 11 · HU-PLA-01..02 · RN-PLA-01..02 · CA-PLA-03.
- A edição em lote do local de guarda é um acréscimo confirmado ao escopo existente de coleção em 22/12/2026; relaciona-se a RN-COL-06, mas não é comportamento já definido pelo PDF.
- Afeta a página `/colecao`, os componentes planejados de `src/components/collection/`, a navegação do layout autenticado, o catálogo `src/messages/pt-BR.json` e os testes de coleção.
- Não requer nova dependência nem mudança de schema do banco; a implementação depende das telas planejadas em `collection-core`, cujo CRUD no servidor já existe. A `scan-continuous` ganha a tarefa de ligar o botão central à tela de scan.
- Referência visual: padrões úteis de interação do Manabox, sem reutilizar assets. Cartas fora da coleção e entrada pela busca global permanecem para a integração de `global-search`.
- Ficam fora da edição em lote: quantidade, condição, foil, idioma e remoção. Scan, comparação de cartas e telas de decks continuam pertencendo às respectivas changes.
