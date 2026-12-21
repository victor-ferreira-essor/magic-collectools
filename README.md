# Magic Collectools

Organizador de coleção e decks de **Magic: The Gathering** — no PC, pelo navegador, e no celular, por app instalado — com scan contínuo pela câmera e valor da coleção em reais.

> **Status atual:** MVP aprovado em 04/12/2026. Em implementação: change `mvp-foundation`. Já existem a base do app, com uma página inicial, e o Docker com banco; contas e PWA entram nos próximos PRs dela (ver [openspec/changes/mvp-foundation](openspec/changes/mvp-foundation)).

## O problema

O app usado hoje para gerenciar a coleção, o Manabox, não permite organizar a coleção e os decks no computador. Revisar uma coleção de **642 cartas**, montar e ajustar **4 decks** e conferir valores fica lento e confinado à tela do celular.

A ideia é simples: **organizar no PC, escanear no celular**. Nenhuma tarefa essencial de organização pode existir só no celular.

## O que o app faz

- **Coleção:** lista de cartas com quantidade, edição, foil/não-foil, idioma, condição (padrão: Near Mint) e onde está guardada (pasta, caixa ou deck).
- **Decks:** decks de diversos formatos, com o formato especificado por deck; em decks Commander, é possível definir o comandante. Dá para ver, em cada carta, em quais decks ela está.
  - **Alocação por quantidade, com aviso e sem bloqueio:** se a mesma carta for adicionada a decks diferentes e só houver 1 cópia, o app avisa mostrando qual outro deck tem essa carta presente, mas permite a alocação e o gerenciamento dos decks. Não reutilizar a mesma carta física entre decks é um hábito pessoal do dono do projeto, **não** uma restrição do app para os usuários.
- **Scan pela câmera:** modo contínuo, como no Manabox — mostrar a carta para a câmera, sem clicar em botão para fotografar. O app identifica a carta, dá feedback sonoro e visual e adiciona; aí mostra-se a carta seguinte. Correção na hora se identificar errado, com desfazer do último lote. As fotos capturadas pela câmera **não são salvas**; só são usadas as imagens oficiais das cartas, em alta qualidade, via API (Scryfall e fontes como Moxfield).
- **Preço:** preço atual de cada carta na **LigaMagic, em R$**, com data e fonte, e valor total estimado da coleção e de cada deck. Scryfall como fallback. **Não** são guardados preços pagos e **não** há alertas de preço.
- **Busca:** busca global em todas as cartas de Magic (via Scryfall), com filtros de nome, edição, tipo, cor, custo de mana e raridade, e opção de adicionar a carta encontrada à coleção e/ou a um deck; e busca só nas cartas da coleção.
- **Importação e exportação:** importar a coleção do Manabox via CSV e importar listas prontas de decks (Moxfield, Archidekt, Manabox ou texto). Exportar coleção e decks em CSV/JSON a qualquer momento.
- **Plataforma:** PC via navegador; celular via app instalado (PWA) ou via navegador — no navegador do celular pode não ter todas as funcionalidades do app instalado. Scan via câmera no app instalado é imprescindível (critério de aceite do MVP). Offline: visualizar a coleção, ver as imagens das cartas e buscar na coleção. **APK Android depois do MVP** (decisão de 21/12/2026: PWA no MVP, APK depois, com a arquitetura preparada desde o início).

## Objetivos do projeto

1. Substituir o Manabox no dia a dia do dono do projeto: importar as 642 cartas, organizar os 4 decks, escanear cartas novas e ver o valor total, no PC e no celular.
2. Responder imediatamente a "onde está esta carta?" — em qual deck, em qual pasta/caixa.
3. Manter o valor da coleção sempre visível e atualizado, em reais, com fonte e data.
4. Crescer de forma ordenada, por especificação: primeiro o MVP, depois o app final (amigos e interesses, Google OAuth, gerenciamento offline, estatísticas, lista de trocas/vendas, wishlist, cartas faltando e histórico de preços).
5. Ser multiusuário, com privacidade por padrão: coleção e decks nascem privados; compartilhar com amigos é sempre uma escolha explícita e revogável.

## MVP x app final

| Capacidade | MVP | App final |
|---|---|---|
| Auth com e-mail e senha | Sim | Sim |
| Auth com Google OAuth | Não | Sim |
| Coleção completa | Sim | Sim |
| Decks com formato e comandante | Sim | Sim |
| Alocação com aviso, sem bloqueio | Sim | Sim |
| Scan contínuo no app instalado | Sim | Sim |
| Preço LigaMagic em R$ e totais | Sim | Sim |
| Busca na coleção e busca global | Sim | Sim |
| Importação Manabox CSV e listas de decks | Sim | Sim |
| Exportação CSV/JSON | Sim | Sim |
| PC via navegador / PWA no celular | Sim | Sim |
| APK Android | Não (PWA instalável) | Sim, depois do MVP |
| Interface em pt-BR | Sim | Sim |
| Outros idiomas da interface (ex.: inglês, espanhol) | Não | Sim, depois do MVP |
| Offline: ver coleção, imagens e buscar | Sim | Sim |
| Offline: gerenciar a coleção | Não | Sim |
| Amigos, privacidade e interesses | Não | Sim |
| Notificações só dentro do app | Não | Sim |
| Wishlist, trocas/vendas e estatísticas | Não | Sim (depois) |
| Cartas faltando e histórico de preços | Não | Sim (depois) |

**Teste do MVP:** importar as 642 cartas, organizar os 4 decks, escanear cartas novas, ver o valor total, usar no PC e no celular.

**Fora do escopo:** chat interno (sem mensagens diretas, comentários ou chat de negociação — nem no MVP, nem depois, salvo decisão explícita do dono do projeto) e scan de várias cartas em uma única foto (tirado do escopo por enquanto). Também nunca haverá registro de preço pago nem alertas de preço.

A visão completa está em [openspec/project.md](openspec/project.md) e na especificação detalhada em [docs/magic-collectools-app-final.pdf](docs/magic-collectools-app-final.pdf).

## Stack proposta

| Camada | Escolha proposta |
|---|---|
| Aplicação | Next.js + TypeScript + Tailwind CSS — um único código para PC (navegador) e celular (PWA instalável) |
| Banco de dados | PostgreSQL + Prisma |
| Autenticação | E-mail e senha no MVP, com Better Auth; Google OAuth somado no app final |
| Dados das cartas | Scryfall como fonte da verdade: nome, edição, raridade, texto e imagem |
| Preços | Adaptador LigaMagic (fonte principal, R$) com cache diário; Scryfall como fallback |
| Imagens | URLs oficiais do Scryfall por `scryfall_id`; Moxfield como alternativa |
| Infraestrutura | Docker + docker-compose (app + banco), volume persistente, migrations na subida |

A stack é uma proposta, a confirmar nos designs das changes. A LigaMagic não tem API pública oficial, então o adaptador de preço precisa lidar com isso e mostrar sempre data e fonte; se a consulta falhar, mostra o último preço cacheado.

## Estrutura do repositório

```
magic-collectools/
├── README.md                 # este arquivo
├── .env.example              # variáveis de ambiente (sem valores reais)
├── .gitignore
├── Dockerfile                # imagens do app e das migrations
├── docker-compose.yml        # banco, migrations, app e e-mail local
├── .github/workflows/        # CI: qualidade, integração, ponta a ponta, Docker, segredos e specs
├── prisma/                   # schema e migrations do banco
├── src/                      # código do app (rotas, componentes, servidor, textos)
├── tests/                    # testes de integração e ponta a ponta
├── docs/
│   ├── README.md             # o que há em docs/
│   ├── mvp-draft.md          # rascunho de alinhamento (histórico)
│   └── magic-collectools-app-final.pdf  # especificação detalhada do app final
└── openspec/                 # FONTE DA VERDADE para o desenvolvimento
    ├── project.md            # visão, escopo, MVP x final, pendências
    ├── specs/                # specs permanentes, uma pasta por capacidade
    │   ├── auth/spec.md
    │   ├── collection/spec.md
    │   ├── decks/spec.md
    │   ├── scan/spec.md
    │   ├── search/spec.md
    │   ├── pricing/spec.md
    │   ├── import-export/spec.md
    │   ├── platform/spec.md
    │   ├── friends-privacy/spec.md
    │   ├── friend-interests/spec.md
    │   ├── notifications/spec.md
    │   ├── wishlist/spec.md
    │   ├── trade-stats/spec.md
    │   └── infra/spec.md
    └── changes/              # changes do MVP (proposal + tasks + deltas de spec)
        ├── mvp-foundation/
        ├── collection-core/
        ├── decks-allocation/
        ├── scan-continuous/
        ├── pricing-ligamagic/
        ├── import-manabox-csv/
        ├── import-decklists/
        └── global-search/
```

## Como rodar

> Por enquanto o app só tem a página inicial. As contas e o PWA chegam nos próximos PRs da `mvp-foundation`.

Primeiro, crie o `.env` e preencha os dois campos marcados com `PREENCHA` (o arquivo sugere como gerar cada valor). Nunca commite o `.env`.

```bash
cp .env.example .env
```

### Com Docker (não precisa de Node.js)

```bash
docker compose up --build
```

Isso sobe o banco, aplica as migrations e abre o app em http://localhost:3000. Os e-mails enviados pelo app aparecem em http://localhost:8025 e não saem da máquina. Os dados ficam em um volume e sobrevivem a `docker compose down`; já `docker compose down -v` **apaga tudo**.

Se alguma porta estiver ocupada, defina `APP_PORT`, `POSTGRES_PORT`, `MAILPIT_SMTP_PORT` ou `MAILPIT_WEB_PORT` no `.env`.

### Para desenvolver

Exige Node.js 24 (versão em `.nvmrc`). O banco e o e-mail continuam no Docker:

```bash
npm ci
docker compose up -d db mailpit
npm run dev
```

Se faltar alguma variável, o app não inicia e mostra o nome dela. Para conferir a conexão com o banco, abra http://localhost:3000/api/health.

### Se o seu `.env` é anterior ao Docker do app

Compare-o com o `.env.example` atual e:

1. renomeie `NEXTAUTH_SECRET` para `BETTER_AUTH_SECRET` e `NEXTAUTH_URL` para `BETTER_AUTH_URL`;
2. apague `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`;
3. preencha `EMAIL_SERVER_HOST`, `EMAIL_SERVER_PORT` e `EMAIL_FROM` com os valores do exemplo;
4. **mantenha a senha do banco**: ela foi gravada no volume na primeira subida.

### Comandos de desenvolvimento

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o app com recarga automática |
| `npm run build` | Gera o build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | ESLint, que também recusa texto fixo nas telas |
| `npm run format` | Formata o código com Prettier |
| `npm run format:check` | Confere a formatação, sem alterar arquivos |
| `npm run typecheck` | Confere os tipos |
| `npm test` | Testes de unidade |
| `npm run test:integration` | Testes com PostgreSQL, em um banco separado com sufixo `_test` |
| `npm run test:e2e` | Testes ponta a ponta sobre o build de produção |
| `npm run db:migrate` | Cria e aplica uma migration a partir do `schema.prisma` |
| `npm run db:deploy` | Aplica as migrations pendentes |
| `./scripts/testar-compose.sh` | Testa a subida do Docker do zero, isolada do ambiente local |

Antes do primeiro `npm run test:e2e`, instale o navegador com `npx playwright install chromium` (no Linux, acrescente `--with-deps` se faltarem bibliotecas). Rode `npm run build` antes, sempre que o código mudar.

Os textos da interface ficam em `src/messages/pt-BR.json`, nunca escritos direto nos componentes.

## Como contribuir

Este projeto usa **OpenSpec** ([Fission-AI/openspec](https://github.com/Fission-AI/openspec)) — desenvolvimento guiado por especificação. A regra central é:

> **Nenhuma feature entra em implementação sem uma change aprovada pelo dono do projeto.**

As specs em `openspec/specs/` são a fonte da verdade, não o histórico de conversas nem este README. Mudança de regra de negócio começa por uma change que altera a spec — nunca por alteração silenciosa de código.

### Fluxo obrigatório por change

1. **Explore** — quando a solução ainda não está clara (por exemplo, a tecnologia do scan), investiga-se antes de propor. Pode ser uma conversa, um spike ou uma pesquisa documentada na change.
2. **Propose** — cria-se a change em `openspec/changes/<nome-da-change>/`, com:
   - `proposal.md` — por quê e o quê (problema, escopo, o que fica fora);
   - `design.md` — como (decisões técnicas, alternativas consideradas);
   - `tasks.md` — passos de implementação, em ordem, cada um verificável;
   - `specs/<capacidade>/spec.md` — o delta da spec, com requisitos no formato `SHALL` / `WHEN` / `THEN` e cenários no formato Dado/Quando/Então.
3. **Revisão e aprovação** — a change só avança com aprovação explícita do dono do projeto. Comentários de revisão devem ser respondidos na change, não só no código.
4. **Apply** — implementam-se as tasks da change aprovada, **e só elas**. Nada fora do escopo da change entra no mesmo PR.
5. **Archive** — ao concluir, os deltas são incorporados às specs permanentes em `openspec/specs/` e a change vai para `openspec/changes/archive/`.

Validação: rode `openspec validate` antes de considerar uma change pronta.

Ferramentas: CLI do OpenSpec (`openspec init` no repo; `npm install -g @fission-ai/openspec@latest` ou `brew install openspec`, Node 22.20+), com skills para assistentes de IA — o que permite usar Muse, Claude, Codex e outros no mesmo repo, todos lendo as mesmas specs.

### Issues e pull requests

- **Antes de abrir um PR, abra (ou vincule) uma issue** descrevendo o problema ou a proposta, e a change OpenSpec correspondente. PR sem change aprovada não é aceito, salvo correções triviais de documentação ou de texto (typo, link quebrado).
- **Uma change pode ter vários PRs; um PR nunca mistura changes.** Quando a change é grande, divida-a em PRs pequenos e em sequência, conforme o `tasks.md`, cada um deixando `main` funcionando. Não misture refatorações grandes e correções no mesmo PR.
- **Título do PR:** `change(<nome-da-change>): <resumo curto>`, por exemplo: `change(scan-continuous): scan contínuo no app instalado`.
- **Descrição do PR:** link para a change, o que foi feito, o que ficou fora, como testar (incluindo o critério de aceite da spec) e, se houver, prints ou vídeo do fluxo.
- **Branch:** crie a partir de `main`, com o nome `change/<nome-da-change>`, mais um sufixo quando houver vários PRs, como `change/mvp-foundation-docker` (ou `fix/<assunto>` para correções triviais sem change). Não commite direto em `main`.
- **Commits:** mensagens curtas, no imperativo e em português ou inglês — escolha uma e mantenha no PR. Exemplos: `adiciona scan contínuo com feedback sonoro`, `corrige aviso de alocação em decks`.
- **Branch principal:** `main`. Não há branch de desenvolvimento separada por enquanto — a definir se o projeto crescer.

### O que revisar antes de enviar

- [ ] A change foi aprovada pelo dono do projeto? (Se não, o PR fica em rascunho.)
- [ ] `openspec validate` passa?
- [ ] Os requisitos da spec têm cenário Dado/Quando/Então e cobrem o que o código faz?
- [ ] O código implementa **só** o que a change aprovou — sem extras, sem "aproveitar para" mudar outra coisa?
- [ ] Nenhum segredo foi commitado? (Veja a seção abaixo.)
- [ ] Lint, formatação, tipos, testes e build passam? (O GitHub Actions confere a cada push.)
- [ ] O comportamento foi testado com dados reais quando a spec exige — por exemplo, o scan deve ser testado com cartas reais antes de fechar o MVP.
- [ ] A documentação afetada foi atualizada (README, `docs/` ou a própria spec)?

### Segredos e segurança

- **Nunca commite segredos:** senhas, tokens, chaves de API, `client_secret`, conteúdo de `.env`, credenciais de banco ou do Google OAuth. Variáveis de ambiente vão em `.env` (local, ignorado pelo Git); o repositório só tem o `.env.example`, com placeholders.
- Senhas de usuário são guardadas com hash, nunca em texto claro.
- Fotos capturadas pela câmera **não** são salvas em lugar nenhum: o frame é processado só em memória e descartado. Só se guardam `scryfall_id` + URL da imagem oficial.
- Repositório público: revise o diff antes de cada push como se qualquer pessoa pudesse lê-lo — porque pode.

### O que NÃO propor

- **Chat interno** — fora do escopo de forma permanente, salvo decisão explícita do dono do projeto. Não proponha mensagens diretas, comentários ou chat de negociação.
- **Scan de várias cartas em uma única foto** — fora do escopo por enquanto. Nenhuma change deve propor detecção multi-carta sem reabrir essa decisão com o dono do projeto.
- **Bloqueio de alocação em decks** — a alocação é com aviso, sem bloqueio. Não proponha impedir o usuário de alocar uma carta em dois decks por falta de cópias.
- **Preço pago ou alertas de preço** — nunca entram no projeto.
- Funcionalidades fora da spec sem change: se a ideia não está em `openspec/specs/` nem em `openspec/project.md`, ela começa como issue + change, não como código.

### Dúvidas e decisões

- Dúvidas sobre regras de negócio: abra uma issue e marque o dono do projeto — não adivinhe a regra no código.
- Divergência entre este README, `docs/` e uma spec: **vale a spec** (`openspec/specs/`), e a divergência deve ser registrada e resolvida em change.
- Sugestões de stack, ferramentas ou processo são bem-vindas como issue, com o porquê e o impacto — a decisão final é do dono do projeto.

## A definir

- Formato de cada um dos 4 decks atuais (para os dados iniciais de teste).
- Deck de teste: "World Shaper" foi sugerido, não confirmado.
- Provedor de e-mail real, a escolher junto com o deploy (no ambiente local, usa-se o Mailpit).
- Credenciais do Google OAuth (só na fase do app final).
- Destino e domínio do deploy.
- Bloqueio de usuários (hoje só existe remoção de amizade).
- Detalhamento fino de wishlist, trocas/vendas e estatísticas (será definido nas changes dessas funcionalidades).

## Links

- Especificação do app final: [docs/magic-collectools-app-final.pdf](docs/magic-collectools-app-final.pdf)
- Rascunho de alinhamento: [docs/mvp-draft.md](docs/mvp-draft.md)
- Visão e escopo (OpenSpec): [openspec/project.md](openspec/project.md)
- OpenSpec: https://github.com/Fission-AI/openspec
- Scryfall: https://scryfall.com/docs/api
