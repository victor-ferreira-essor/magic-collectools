# Tarefas: collection-management-ui

> **Pré-requisitos:** a aprovação do design inteiro, registrada com a data no topo do `design.md`, e as telas da `collection-core` (tarefas 4.1–4.4); o CRUD no servidor (3.2–3.6) já está pronto. Esta change não implementa o scan.
>
> Em cada tarefa, escrever primeiro o teste indicado, confirmar que falha, implementar o mínimo e verificar novamente. Textos visíveis ficam em `src/messages/pt-BR.json`.

## 1. Alteração de local em lote

- [ ] 1.1 **Criar operação de servidor para alterar o local dos itens selecionados (REQ-COL-13).**
  - Arquivos: alterar `src/server/collection/items.ts`; criar `src/app/api/colecao/itens/lote/route.ts`; alterar `tests/integration/collection.test.ts`.
  - Teste que falha primeiro: mover vários itens para um local muda somente `locationId`; selecionar “Sem local” remove o vínculo; itens alocados mantêm alocações e continuam mostrando o deck como local prioritário; quando itens ficam idênticos, quantidades e alocações são somadas, inclusive ao mover de uma vez três itens iguais de três locais diferentes, sem perder nenhuma cópia; um ID inexistente, de outra conta ou local de outra conta rejeita o lote inteiro, sem alteração parcial.
  - Verificar: `npm run test:integration` passa.

- [ ] 1.2 **Permitir seleção e edição de local na interface (REQ-COL-13).**
  - Arquivos: criar `src/components/collection/bulk-location-editor.tsx`; alterar `src/components/collection/collection-browser.tsx`, `collection-table.tsx`, `collection-grid.tsx`, `src/messages/pt-BR.json` e `tests/e2e/collection.spec.ts`.
  - Teste que falha primeiro: selecionar vários itens na lista ou galeria exibe a ação de local em lote; confirmar um destino atualiza os itens e a seleção; a interface não oferece quantidade, acabamento, condição, idioma ou remoção como ação em lote; itens juntados geram aviso; uma falha de gravação é informada e não é apresentada como sucesso; sem conexão, a ação fica desabilitada com "Requer conexão" (REQ-PLA-04).
  - Verificar: `npm run test:e2e` passa em PC e celular.

## 2. Detalhe responsivo da carta

- [ ] 2.1 **Exibir o detalhe ao lado da coleção no PC (REQ-COL-11).**
  - Arquivos: alterar `src/components/collection/collection-browser.tsx`, `collection-table.tsx`, `collection-grid.tsx`, `src/components/collection/item-detail.tsx`, `src/app/(app)/colecao/page.tsx`, `src/messages/pt-BR.json` e `tests/e2e/collection.spec.ts`.
  - Teste que falha primeiro: selecionar um item na lista ou galeria mantém a coleção visível e abre o detalhe em painel lateral; a edição individual continua disponível sem ser confundida com edição em lote.
  - Verificar: `npm run build && npm run test:e2e` passa em viewport de PC.

- [ ] 2.2 **Abrir painel rápido e detalhe completo no celular (REQ-COL-12).**
  - Arquivos: alterar `src/components/collection/collection-browser.tsx`, `src/components/collection/item-detail.tsx`, `src/messages/pt-BR.json` e `tests/e2e/collection.spec.ts`.
  - Teste que falha primeiro: tocar em uma carta abre o painel rápido; “Ver carta” mostra a imagem oficial em destaque e edição, acabamento, condição, idioma, quantidade e local; a imagem em inglês da mesma impressão é usada quando a localizada não existe; o deck continua prioritário como local; preço só aparece quando disponível e com fonte e data.
  - Verificar: `npm run build && npm run test:e2e` passa em viewport de celular.

## 3. Navegação móvel

- [ ] 3.1 **Adicionar navegação fixa com o scan central (REQ-PLA-13).**
  - Arquivos: criar `src/components/app-navigation.tsx`; alterar `src/app/(app)/layout.tsx`, `src/components/page-main.tsx`, `src/messages/pt-BR.json` e `tests/e2e/collection.spec.ts`.
  - Teste que falha primeiro: em viewport de celular, a barra autenticada permanece no rodapé, o acesso ao scan fica central e destacado e o conteúdo não fica encoberto; tocar no acesso mostra o aviso de que o scan ainda não está disponível, sem sair da tela, ou abre a tela de scan, se a `scan-continuous` já a tiver entregue; em viewport de PC, a barra inferior não aparece.
  - Verificar: `npm run build && npm run test:e2e` passa em PC e celular.

## 4. Verificação integrada

- [ ] 4.1 **Conferir o comportamento completo e os artefatos.**
  - Arquivos: `openspec/changes/collection-management-ui/` e todos os arquivos alterados pelas tarefas anteriores.
  - Teste que falha primeiro: verificar os cenários REQ-COL-11..13 e REQ-PLA-13 no navegador; confirmar que a comparação continua conforme `card-comparison`, sem entrada global nem ação de adicionar a deck nesta change.
  - Verificar: `npm run lint && npm run format:check && npm run typecheck && npm test && npm run test:integration && npm run build && npm run test:e2e` e `npx --yes @fission-ai/openspec@2.4.2 validate --all` passam.
