# Tasks: collection-core

## 1. Modelo e CRUD

- [ ] 1.1 Modelar item da coleção (usuário, `scryfall_id`, quantidade, foil, condição, idioma, local de guarda) com Prisma + migration.
- [ ] 1.2 Criar/editar/remover itens, com condição padrão Near Mint.
- [ ] 1.3 Somar quantidades de itens idênticos; criar item distinto quando foil, condição, idioma ou local diferirem.

## 2. Regras de quantidade e remoção

- [ ] 2.1 Impedir quantidade negativa.
- [ ] 2.2 Ao reduzir abaixo do total alocado, avisar os decks afetados e salvar mesmo assim (CA-COL-01).
- [ ] 2.3 Remoção de item com alocações exige confirmação e remove as alocações.

## 3. Exibição

- [ ] 3.1 Listar, filtrar e ordenar a coleção no PC e no celular.
- [ ] 3.2 Detalhe da carta: mostrar o deck como local prioritário quando alocada (CA-COL-02); senão, pasta/caixa.
- [ ] 3.3 Imagem oficial em alta qualidade, com fallback para inglês (mesma impressão).

## 4. Leitura offline com dados reais

> Conclui o aceite da leitura offline iniciada em `mvp-foundation` (decisão P4 do design dela).

- [ ] 4.1 Ligar os dados reais da coleção ao snapshot offline, incluindo o download das imagens: preencher `cards` em `GET /api/colecao` e ajustar o contrato em `src/lib/offline/snapshot.ts` (aumentando `SNAPSHOT_VERSION` se o formato mudar).
- [ ] 4.2 Validar CA-PLA-01 no celular: em modo avião, abrir a coleção, ver uma carta com imagem e encontrá-la pela busca.

## 5. Validação

- [ ] 5.1 Confirmar que nenhum campo ou valor de preço pago aparece em tela, relatório ou exportação (CA-COL-03).
- [ ] 5.2 Confirmar que a coleção é privada por padrão.
- [ ] 5.3 Rodar `openspec validate`.
