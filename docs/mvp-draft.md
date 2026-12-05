# Magic: The Gathering — organizador de coleção e decks (rascunho de MVP v2)

Atualizado em 04/12/2026 com as respostas do Victor às 8 perguntas. Nada aqui foi construído ainda; são propostas para ele corrigir.

## O que o Victor já confirmou
- Coleciona cartas e decks de Magic; usa o Manabox hoje, mas sente falta de funcionalidades.
- Precisa gerenciar coleção e decks, saber quais cartas estão em quais decks e acompanhar o preço médio das cartas.
- Requisito importante: escanear cartas pela câmera e incluí-las na coleção, indicando se a carta está em um deck.
- Coleção atual: 642 cartas, divididas em 4 decks e outras cartas na coleção.
- Não usa a mesma carta física em mais de 1 deck. Quando precisa da mesma carta em decks diferentes, costuma ter mais de uma unidade. Isso é um hábito pessoal dele, não uma restrição do app: se a mesma carta for adicionada a decks diferentes e o usuário só tiver 1 cópia, o app avisa mostrando qual outro deck tem essa carta, mas permite gerenciar os decks.
- Principal falta no Manabox: não poder usar no PC para organizar a coleção e os decks.

## App final vs MVP — separação confirmada (04/12/2026)
Victor observou que o rascunho estava misturando app final com MVP. As seções 1–10 abaixo descrevem o **app final** (visão completa). Abaixo está o corte **confirmado** para o **MVP** — aprovado por ele em 04/12/2026.

### App final (visão completa — tudo o que já foi alinhado)
- Coleção completa, decks de vários formatos (com comandante em Commander), scan contínuo, preço LigaMagic em R$ + totais, busca global + só na coleção, importação Manabox CSV + listas Moxfield/Archidekt/texto, PC via navegador + PWA no celular, offline para ver/gerenciar/buscar a coleção com imagens, auth Google + e-mail/senha, amigos + privacidade + interesses (nas duas áreas, com status e popup de qualquer edição), lista de trocas/vendas, estatísticas, wishlist, cartas faltando, histórico de preço, cruzar interesses como sugestão de troca, exportação CSV/JSON.
- Infraestrutura (vale para MVP e final): repo `magic-collectools` público, Docker, Next.js + TypeScript + Tailwind, PostgreSQL + Prisma, Scryfall, OpenSpec, sem chat interno.
- Scan de várias cartas em uma única foto foi tirado do escopo do projeto, por enquanto — não entra nem no app final por agora.

### MVP confirmado (mínimo para substituir o Manabox para ele)
Teste do MVP: ele importa as 642 cartas, organiza os 4 decks, escaneia cartas novas, vê o valor total, usa no PC e no celular.
1. **Fundação**: repo, Docker, Next.js + Postgres, auth apenas com e-mail e senha (sem OAuth no MVP), OpenSpec.
2. **Coleção**: criar/editar/remover cartas, com quantidade, edição, foil, idioma, condição (Near Mint) e onde está guardada. Sem preço pago.
3. **Decks**: criar deck com formato e, em Commander, comandante. Alocar cartas por quantidade e ver em quais decks cada carta está. Aviso, não bloqueio: se a mesma carta for adicionada a decks diferentes e só houver 1 cópia, o app avisa mostrando qual outro deck tem essa carta, mas permite a alocação.
4. **Scan contínuo no app instalado**: sem botão, com beep + visual, correção e desfazer. Critério de aceite do MVP.
5. **Preço**: LigaMagic em R$ por carta + total da coleção e de cada deck, com data/fonte e Scryfall como fallback.
6. **Busca**: busca na coleção + busca global básica para adicionar cartas (nome + filtros de edição, tipo, cor, custo e raridade).
7. **Importação**: Manabox via CSV + listas de decks Moxfield/Archidekt/texto.
8. **Plataforma + offline no MVP**: PC via navegador + PWA instalável. Offline no MVP: visualizar a coleção, ver imagens e buscar na coleção, com dados e imagens em cache. Gerenciar offline fica para depois. Preços atualizam online.
9. **Exportação**: CSV/JSON da coleção/decks.

### Confirmado para depois do MVP (app final, não no MVP)
- Amigos, privacidade de compartilhamento e interesses (as duas áreas, status, popup de qualquer edição, quantidade 2).
- Wishlist (já estava para depois).
- Lista de trocas/vendas e estatísticas.
- Gerenciar offline.
- Cartas faltando, histórico de preço, cruzar interesses.
- Google OAuth (no MVP só e-mail e senha).
- App nativo, só se o PWA não der conta do scan.

## MVP proposto (primeira versão usável)
1. **Coleção**: lista de cartas com quantidade, edição, foil/não-foil, idioma, condição (padrão: Near Mint), onde está guardada (pasta/caixa/deck) e preço atual na LigaMagic. Preço pago não é guardado — só os preços atuais.
2. **Scan pela câmera**: modo contínuo, como no Manabox — mostrar a carta para a câmera, sem clicar em botão para fotografar. O app identifica, dá feedback sonoro e visual, adiciona, e ele mostra a carta seguinte. Também vale foto de uma carta por vez. Se o scan errar, ele corrige na hora, com desfazer para os últimos scans.
3. **Decks**: criar deck (nome + formato), com diversos formatos possíveis e especificação de qual é o formato do deck. Para decks Commander, deve ser possível definir quem é o comandante. Adicionar cartas da coleção, e ver em cada carta em quais decks ela está. O controle é por quantidade, com aviso e não bloqueio: se a mesma carta for adicionada a decks diferentes e o usuário só tiver 1 cópia, o app avisa mostrando qual outro deck tem essa carta presente, mas mesmo assim permite gerenciar os decks.
4. **Preço**: valor atual na LigaMagic em R$ por carta, valor total estimado da coleção e de cada deck. Scryfall como fallback. Sem alertas de preço e sem guardar preço pago.
5. **Importação**: importar a coleção atual do Manabox via CSV e importar listas prontas de decks (Moxfield, Archidekt, Manabox ou texto).
6. **Onde usar**: PC via navegador. Celular via app instalado ou via navegador — no navegador do celular pode não ter todas as funcionalidades do app instalado. Proposta: PWA instalável no MVP (um código só, instalável no Android), com scan contínuo completo no app instalado; no navegador do celular, organização e busca funcionam, scan pode ser limitado. **Scan via câmera no app instalado é imprescindível — critério de aceite do MVP.** App nativo separado fica para depois, só se o PWA não der conta do scan.
    - **Offline**: no offline deve ser possível visualizar e gerenciar a coleção, inclusive ver as imagens das cartas, e fazer busca na coleção, com as informações das cartas. As imagens das cartas também devem ficar disponíveis offline — ou seja, cache local das imagens e dos dados da coleção, não só carregamento sob demanda. Preços são atualizados quando voltar a ficar online.
7. **Extras no app final** (não no MVP): lista de trocas/vendas, estatísticas (valor por cor/edição, cartas mais caras) e busca avançada. Wishlist fica para um momento futuro — ver "Fica para depois".
8. **Busca global**: buscar em todas as cartas de Magic (via Scryfall), com filtros de nome, edição, tipo, cor, custo de mana e raridade, e adicionar a carta encontrada à coleção e/ou a um deck — escolhendo impressão, quantidade, foil, condição e idioma na hora de adicionar. A busca tem um modo "só na minha coleção", para buscar apenas entre as cartas que ele já tem.
9. **Amigos e privacidade**: amizade precisa de aceite dos dois lados. Encontra-se o amigo por nome de usuário, envia-se um convite e o outro usuário precisa aceitar para a amizade valer. Deve ser possível desfazer amizades/remover amigos — ao remover, o ex-amigo perde o acesso na hora. Cada usuário escolhe se amigos podem ver sua coleção e/ou seus decks — controle separado por coleção e por deck, padrão: privado, sem ninguém ver até ele liberar. Quem não é amigo não vê nada. Local da guarda só é mostrado para amigos caso a carta esteja em um deck (liberado) — assim os amigos veem se aquela carta está em algum deck do usuário; pasta/caixa não aparece para amigos. Preço pago não é guardado, então nem entra nessa discussão.
10. **Interesses dos amigos em suas cartas** (refinado em 04/12/2026):
    - **Quem pode**: só amigo aceito, e só numa carta que ele já pode ver (coleção/deck liberado). Sem amizade ou sem permissão de visualização, não aparece o botão.
    - **Onde**: no detalhe da carta, na coleção/deck do amigo, botão "Tenho interesse" (toggle — dá para retirar o interesse depois).
    - **O que é**: interesse numa cópia/impressão específica daquela entrada (edição, foil, idioma), 1 interesse ativo por amigo por carta. Não é reserva, não bloqueia a carta, não é oferta de troca e não impede o dono de trocar com outra pessoa.
    - **Popup de outras edições**: se o dono tiver mais de uma edição da mesma carta, ao declarar interesse surge um popup: "[NOME DO DONO DA CARTA] tem outras edições desta carta. Deseja demonstrar interesse em qualquer edição desta carta?" — com opções "Sim, qualquer edição" ou "Não, só esta edição". Se escolher qualquer edição, o interesse vale para qualquer edição que o dono tenha, e o dono vê isso.
    - **Quantidade**: 1 por padrão. Pode pedir 2 cópias, caso o dono tenha mais de uma cópia daquela carta. A quantidade pedida não pode passar da quantidade que o dono tem.
    - **Resposta do dono**: o dono pode responder com um status — pendente (novo) → visto / disponível para troca / não disponível / concluído (trocado). O amigo vê o status da sua própria declaração.
    - **Notificação ao dono**: apenas dentro do app, com texto "Seu amigo [NOME] tem interesse em [NOME DA CARTA] ([EDIÇÃO])", mais um contador/badge na área de interesses. Sem e-mail e sem push.
    - **Área do dono — "Interesses nas minhas cartas"**: lista agrupada por carta, mostrando quem tem interesse, quando declarou, quantidade pedida, se é edição específica ou qualquer edição, status, e em qual deck ela está (se estiver). Filtros por carta, amigo e status. O amigo que declarou vê só o próprio interesse, não vê quem mais tem interesse na mesma carta — só o dono vê a lista completa.
    - **Área do interessado — "Cartas de amigos que eu tenho interesse"**: o usuário também tem uma área mostrando as cartas de amigos que ele marcou com "tenho interesse", organizadas por qual amigo é dono daquela carta. Em cada item, mostra a carta, o dono, a quantidade pedida, se é edição específica ou qualquer edição, e o status respondido pelo dono.
    - **Fim do interesse**: o amigo pode retirar; se a amizade for desfeita, os interesses somem; se o dono remover a carta ou zerar a quantidade, o interesse fica como indisponível.
    - **Não é**: não há chat interno neste projeto — sem mensagens diretas, comentários ou chat de negociação. A comunicação sobre um interesse é só via status e notificação dentro do app. Se virar troca, a negociação acontece fora do app, usando a lista de trocas que já está no MVP. No futuro, dá para cruzar interesses: "você quer uma carta dele e ele quer uma sua" como sugestão de troca.

## Requisitos técnicos (04/12/2026)
- **Login**: app final com Google OAuth e também e-mail + senha. No MVP, apenas e-mail + senha, sem OAuth. E-mail + senha precisa de verificação de e-mail, recuperação de senha e senha com hash (nunca em texto claro).
- **GitHub**: repositório `magic-collectools`, público (definido em 04/12/2026). Pendente: seleção de repositórios na autorização do GitHub, que já deu certo mas ainda aguardava essa escolha.
- **Imagens**: não salvar as fotos capturadas pela câmera. Salvar/usar apenas as imagens oficiais em alta qualidade via API/fontes como Scryfall (e Moxfield como alternativa), guardando a URL e o ID Scryfall da carta. As imagens das cartas também devem ficar disponíveis offline, com cache local — ver Offline no item 6.
- **Docker**: rodar a partir de containers — Dockerfile + docker-compose (app + banco), com variáveis por ambiente, sem segredos no código.

## Stack proposta (atualizada 04/12/2026, a confirmar na construção)
- **App**: Next.js + TypeScript + Tailwind — um código só para PC e celular, como PWA instalável.
- **Auth**: no MVP, apenas e-mail/senha (Auth.js/NextAuth ou equivalente). Google OAuth fica para o app final, com credenciais via variáveis de ambiente.
- **Banco**: PostgreSQL + Prisma, com volume persistente no Docker e migrations na subida do container.
- **Dados das cartas**: Scryfall como fonte da verdade — nome, edição, raridade, texto e imagem (`small / normal / large / png`, `art_crop`). Imagem em português quando existir; se não existir para aquela impressão, cair para a imagem em inglês da mesma impressão.
- **Imagens**: processar o frame da câmera só em memória para identificar a carta e descartar na hora. Guardar só `scryfall_id` + URL da imagem oficial. As imagens devem ficar disponíveis offline: cache local (PWA / IndexedDB / service worker) das imagens da coleção e dos dados das cartas, para visualizar e buscar offline. Preços ficam para atualização online.
- **Preço**: adaptador de preço — LigaMagic como fonte principal em R$, com cache diário, e Scryfall como fallback. LigaMagic não tem API pública oficial, então o adaptador precisa lidar com isso e mostrar sempre data e fonte do preço. Se a consulta falhar, mostrar o último preço cacheado.
- **Scan**: OCR do nome + match no Scryfall, com beep e feedback visual, correção manual para edição/foil. Double-face e foil são os casos que mais devem precisar de correção no início.
- **Qualidade/backup**: README com como rodar (`docker compose up`), `.env.example` sem segredos, GitHub Actions para lint/teste/build a cada push, exportação da coleção/decks em CSV/JSON a qualquer momento e desfazer do último lote de scan.
- **Repo**: `main` como branch principal. Nome: `magic-collectools`, público.

## Processo de desenvolvimento — OpenSpec (04/12/2026)
- **Obrigatório**: desenvolvimento segue o OpenSpec ([Fission-AI/openspec](https://github.com/Fission-AI/openspec)) — spec-driven development, em Markdown, leve e iterativo.
- **Regra central**: alinhar a spec antes de escrever código. Nenhuma feature entra em implementação sem uma change aprovada por ele.
- **Estrutura no repo**:
  ```
  openspec/
    project.md
    specs/
      collection/spec.md
      decks/spec.md
      scan/spec.md
      pricing/spec.md
      auth/spec.md
      friends-privacy/spec.md
      friend-interests/spec.md
      search/spec.md
      platform/spec.md
      import/spec.md
      wishlist/spec.md
      infra/spec.md
    changes/
      <nome-da-change>/
        proposal.md
        design.md
        tasks.md
        specs/
    changes/archive/
  ```
- **Fluxo por change**: `/openspec-explore` (quando ainda não sabe como fazer) → `/openspec-propose <nome>` (cria proposal + specs + design + tasks) → ele revisa/aprova → `/openspec-apply-change` (implementa as tasks) → verifica → `/openspec-archive-change` (arquiva e atualiza as specs em `openspec/specs/`).
- **Formato das specs**: requisitos em Markdown com cenários concretos, no estilo `SHALL` / `WHEN` / `THEN`, por exemplo: "o app SHALL permitir escanear em modo contínuo; WHEN a câmera identificar uma carta, THEN dar feedback sonoro e visual e adicionar à coleção".
- **Ferramenta**: CLI do OpenSpec (`openspec init` no repo; `npm install -g @fission-ai/openspec@latest` ou `brew install openspec`, Node 22.20+), com skills para 30+ assistentes de IA — o que também serve como ponte para ele usar Muse, Claude, Codex e outros no mesmo repo, todos lendo as mesmas specs.
- **Validação**: rodar `openspec validate` antes de considerar uma change pronta; specs em `openspec/specs/` são a fonte da verdade, não o histórico do chat.
- **Primeiras changes sugeridas, a partir deste rascunho**: `mvp-foundation` (repo, Docker, Next.js + Postgres, auth só e-mail/senha), `collection-core`, `scan-continuous`, `decks-allocation`, `pricing-ligamagic`, `import-manabox-csv`, `import-decklists`, `global-search`. Depois do MVP: `friends-privacy`, `friend-interests`, `google-oauth`, `offline-manage`, `wishlist`, `trade-stats`.

## Fica para depois do MVP
- Histórico de preço; visão de "cartas faltando" para completar um deck.
- **Wishlist** (com preço das cartas) — fica para um momento futuro, anotada aqui para próximas funcionalidades, não entra no MVP.
- Amigos, privacidade e interesses; lista de trocas/vendas; estatísticas; gerenciar offline; Google OAuth.

## Fora do escopo
- **Chat interno: não terá.** Sem mensagens diretas, comentários ou chat de negociação entre usuários, no MVP nem depois — salvo se ele mudar de ideia explicitamente. A comunicação entre usuários no app se limita a convite de amizade, declaração de interesse e resposta com status, além das notificações dentro do app.
- **Scan de várias cartas em uma única foto: fora do escopo, por enquanto.** Tirado do escopo do projeto em 04/12/2026, não entra nem no app final por agora.

## O que já está destravado
1. Exportação do Manabox em CSV: sim.
2. Preço em R$ via LigaMagic como fonte principal: sim.
3. Scan: uma por vez ou contínuo, sem botão, com feedback sonoro e visual: sim.

## Próximo passo
MVP confirmado em 04/12/2026. Construir o MVP com auth só e-mail/senha, coleção, decks, scan contínuo, preço LigaMagic, busca, importação Manabox CSV + decklists, PC + PWA com offline de visualização/busca/imagens, e exportação. Testar o scan com cartas reais dele antes de avançar. Deck de teste sugerido (não confirmado): World Shaper, que ele já está acompanhando.
