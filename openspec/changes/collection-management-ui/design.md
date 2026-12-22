# Design: collection-management-ui

> **Status: aprovação do design inteiro pendente.** O dono do projeto aprovou o conceito de interface em 22/12/2026 e, no mesmo dia, decidiu o que o botão do scan faz antes de o scan existir (decisão 4). Ele ainda vai revisar este documento; até a aprovação ser registrada aqui, com a data, nada desta change é implementado.
>
> A edição em lote fica restrita ao local de guarda, conforme o escopo confirmado para esta change.

## Contexto

Ver `proposal.md` para a motivação e `specs/collection/spec.md` e `specs/platform/spec.md` para os comportamentos desta change.

Hoje `src/app/(app)/colecao/page.tsx` é apenas um espaço reservado e `src/app/(app)/layout.tsx` contém cabeçalho, sem navegação móvel. A `collection-core` já entregou, no servidor, o CRUD de itens e locais e a coleção real em `GET /api/colecao`. Faltam as telas dela (tarefas 4.1 a 4.5): `src/lib/collection-view.ts`, os componentes `src/components/collection/collection-browser.tsx`, `collection-table.tsx`, `collection-grid.tsx`, `collection-filters.tsx` e `item-detail.tsx`, além dos testes de coleção. Esta change estende essa base e só deve ser implementada depois que essas telas estiverem prontas; não altera a change `collection-core`.

O layout atual usa Next.js App Router, autenticação no layout e páginas protegidas com `requireUser()`. Rotas de API autenticadas usam `withUser()`. A coleção e os locais são privados e filtrados pela conta. O modelo já permite itens sem local e junta itens com atributos idênticos. O scan tem change própria (`scan-continuous`), que ainda não define uma URL de entrada.

## Objetivos e não objetivos

**Objetivos:**

- Consultar a coleção em lista ou galeria sem perder o contexto da seleção.
- Expor detalhe rápido e completo com dados consistentes com as specs de coleção, preços e imagens.
- Permitir edição individual existente e seleção múltipla para alterar somente o local de guarda.
- Fazer a navegação autenticada no celular reservar o centro do rodapé para o scan.

**Não objetivos:**

- Implementar CRUD de coleção, busca global, tela de decks, scan ou adaptador de preços.
- Alterar as regras dos itens, a privacidade, o formato offline ou o schema do banco.
- Incluir quantidade, acabamento, condição, idioma ou remoção na edição em lote.
- Redefinir a comparação de cartas, suportar cartas fora da coleção ou adicionar ação de deck à comparação.
- Copiar imagens, ícones, marca ou outros assets do Manabox.

## Decisões

### 1. Manter a coleção visível enquanto se consulta uma carta

**Escolha:** no PC, a coleção usa uma lista limpa por padrão e abre o detalhe do item selecionado em um painel ao lado. O controle já previsto pela `collection-core` alterna entre lista e galeria; a seleção continua disponível nos dois modos. No celular, a lista permanece como modo inicial e pode alternar para a galeria.

**Alternativas consideradas:**

- Abrir um detalhe em uma página separada a cada seleção: facilita um endereço próprio, mas interrompe a comparação visual com a coleção.
- Usar apenas a galeria: dá destaque às imagens, mas mostra menos itens de uma vez e não atende tão bem à organização de uma coleção extensa.
- **Lista/galeria com painel selecionado (escolhida):** mantém a densidade da lista, oferece a visão visual quando desejada e preserva o contexto ao consultar uma carta.

### 2. Painel rápido no celular e detalhe completo sob demanda

**Escolha:** tocar em uma carta abre um painel rápido; “Ver carta” expande para o detalhe completo sem criar outra fonte de dados. O detalhe completo mostra a imagem oficial de alta qualidade em destaque e os atributos da cópia. Usa a imagem oficial em inglês da mesma impressão se a imagem localizada não existir, conforme REQ-COL-07; exibe o deck como local prioritário conforme REQ-COL-06. Um preço só aparece quando já estiver disponível pela capacidade de preços e sempre acompanha fonte e data, conforme REQ-PRE-09.

**Alternativas consideradas:**

- Abrir o detalhe completo imediatamente: reduz um toque, mas tira a pessoa da listagem em uma ação comum de consulta rápida.
- Criar uma rota independente para cada detalhe: oferece link direto, mas exige uma navegação e uma forma de carregamento que não existem na coleção atual.
- **Dois níveis no mesmo fluxo (escolhido):** mantém a consulta rápida leve e reserva a imagem e todos os atributos para “Ver carta”, reutilizando o item selecionado.

### 3. Edição em lote isolada e limitada ao local

**Escolha:** controles de seleção adicionam ou removem itens da seleção; uma barra de ações permite escolher um local de destino comum, inclusive “Sem local”, pois a coleção já permite itens sem local. A ação não oferece campos para os demais atributos nem remoção.

A gravação deve ser uma operação de lote no servidor, por exemplo `PATCH /api/colecao/itens/lote`, que recebe os IDs selecionados e apenas o novo `locationId`. Usará `withUser()`, validará todos os IDs contra o usuário da sessão e fará a alteração em transação, sem atualizar itens de outra conta. Se itens ficarem idênticos após a mudança de local, aplica-se a regra já existente de junção (REQ-COL-10), somando quantidades e alocações; a interface atualiza a lista e informa a junção. Nenhuma migration é necessária.

A gravação passa por `writeCollection()`, como as demais da coleção. A função `mergeItems()` aceita um só item de origem para cada destino. Um lote pode levar ao mesmo local vários itens iguais, vindos de locais diferentes; nesse caso, é preciso juntar um par por vez ou somar as origens antes, senão cópias se perdem.

Sem internet, a seleção e a edição em lote ficam indisponíveis ou sinalizadas com "Requer conexão", como as outras edições (REQ-PLA-04).

**Alternativas consideradas:**

- Enviar uma edição individual por item: reaproveita a rota existente, mas pode deixar apenas parte da seleção alterada se uma chamada falhar.
- **Uma operação de lote transacional (escolhida):** preserva a unidade da ação do usuário e mantém a autorização e as regras de junção no servidor.

### 4. Navegação móvel separada do cabeçalho

**Escolha:** adicionar ao layout autenticado uma barra fixa inferior apenas em larguras de celular; o acesso ao scan ocupa o centro e recebe maior destaque visual. As demais entradas apontam somente para áreas já existentes ou entregues por changes próprias. Incluir espaço inferior suficiente e respeitar a área segura do aparelho para a barra não cobrir conteúdo.

**Antes de o scan existir (decisão do dono do projeto em 22/12/2026):** a barra aparece completa, e tocar no scan mostra um aviso de que ele ainda não está disponível, sem sair da tela. A `scan-continuous` troca o aviso pela tela de scan. As outras opções eram mostrar a barra só quando o scan existisse, que era a recomendação, ou mostrá-la antes sem o botão central.

**Alternativas consideradas:**

- Manter só o cabeçalho atual: simples, mas não corresponde ao acesso fixo solicitado para uso com uma mão.
- Reproduzir no celular a navegação de desktop: economiza um componente, mas não oferece o destaque central para scan.
- **Barra móvel dedicada (escolhida):** mantém o cabeçalho e seus controles de conta, acrescentando a navegação móvel sem mudar rotas ou comportamentos das outras áreas.

### 5. Integrar sem duplicar capacidades adjacentes

- O conteúdo e a ordenação da coleção continuam sob `collection-core`; esta change estende seus componentes e catálogo, sem recriar filtros ou carregamento.
- A ação de scan na barra apenas abre a experiência definida em `scan-continuous` ou, antes dela, mostra o aviso; não implementa câmera nem reconhecimento.
- Os detalhes usam dados oficiais por `scryfall_id`. Nenhuma imagem da câmera é salva.
- A comparação permanece conforme `card-comparison`: origem no MVP limitada à coleção/detalhe, tabela com linhas alinhadas, até quatro cartas no PC e duas visíveis no celular, alternância para inglês e preço opcional com fonte/data. A comparação não oferece adicionar a deck; cartas fora da coleção e entrada pela busca global permanecem para `global-search`. Esta change não altera nem repete esses requisitos.
- Os textos novos ficam em `src/messages/pt-BR.json`, sem texto visível fixo nos componentes.

## Riscos e compensações

- **A barra fixa pode encobrir conteúdo em telas pequenas** → reservar espaço abaixo da página, respeitar a área segura e validar em viewport móvel.
- **O painel ao lado pode apertar a lista em telas intermediárias** → ativar o layout dividido apenas quando houver largura suficiente; abaixo do breakpoint, usar o fluxo de painel móvel.
- **Itens selecionados podem se juntar ao mudar o local, inclusive vários em um só** → executar a regra de junção e de transferência de alocações no servidor, com teste de integração que confere o total de cópias e aviso na interface.
- **A capacidade de preços pode ainda não existir** → não mostrar placeholder nem preço sem fonte/data; o bloco só aparece quando a capacidade fornecer dados.
- **A barra pode ficar pronta antes do scan** → o botão central mostra o aviso; a `scan-continuous` tem uma tarefa para trocá-lo pela tela de scan.

## Plano de migração

Sem mudança de banco, dependência ou migração de dados. A entrega depende das telas da `collection-core`; a ligação com a tela de scan é feita pela `scan-continuous`. Reverter consiste em remover os componentes e a navegação acrescentados, preservando as rotas e os dados da coleção.

## Pergunta aberta

A URL do scan será definida pela `scan-continuous`, que também liga o botão central a ela. Isso não impede esta change: até lá, o botão mostra o aviso.
