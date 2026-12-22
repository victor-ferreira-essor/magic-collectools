# Design: mvp-foundation

> **Status: aprovado pelo dono do projeto em 21/12/2026**, com a opção A em P1 a P5
> (ver [Decisões do dono do projeto](#decisões-do-dono-do-projeto)). No mesmo dia, P1 foi revista:
> outros idiomas foram previstos para depois do MVP, e o design passou a usar `next-intl`.

## Context

O motivo e o escopo estão em `proposal.md`; os requisitos, em `openspec/specs/{auth,infra,platform}`.
O que condiciona a solução:

- **Não há código.** Existem o repositório público, o README, as specs, o `.env.example` e um
  `docker-compose.yml` só com o PostgreSQL 16.
- **O destino de deploy não está definido** (REQ-INF-04) e não há domínio próprio. Nada aqui pode
  depender de um provedor de hospedagem.
- **A coleção ainda não existe.** Ela nasce em `collection-core`, mas a leitura offline dela está
  nesta change (ver P4).
- **O APK vem depois** (REQ-PLA-09/10): o PWA precisa nascer completo o bastante para ser
  empacotado como TWA ou reaproveitado no Capacitor.
- **Uma pessoa desenvolve e revisa.** Menos peças vale mais que flexibilidade hipotética.

## Goals / Non-Goals

**Goals:**

- `docker compose up` em máquina limpa entrega o app no navegador, com o banco migrado.
- Fluxo completo de conta: cadastro, verificação, login, logout e recuperação de senha.
- PWA instalável, com uma base offline que as próximas changes usam sem redesenhar.
- CI que barra regressão e vazamento de segredo desde o primeiro PR com código.

**Non-Goals:**

- Google OAuth, nem como código desligado: nenhum provider, botão ou rota.
- APK, TWA, `assetlinks.json` ou Capacitor.
- Modelo de dados de coleção, decks, cartas ou preços; câmera e scan.
- Edição offline, fila de sincronização e push.
- Tradução para outros idiomas e seletor de idioma.
- Deploy em produção.

## Decisions

Versões consultadas no registro do npm em 21/12/2026. Todas entram fixadas (sem `^`), com
`package-lock.json` commitado; atualização é sempre um commit explícito.

### 1. Plataforma: Next.js 16 em um único app

| Peça | Versão | Observação |
|---|---|---|
| Node.js | 24 (LTS) | Mesma linha no Docker, no CI e em `.nvmrc` |
| Next.js | 16.5.3 | App Router, Turbopack, `output: "standalone"` |
| React | 19.3.1 | |
| TypeScript | **6.0.3** | **Não a 7**, ver abaixo |
| ESLint | **9.39.5** | **Não a 10**, ver abaixo |
| Tailwind CSS | 4.3.5 | |
| Zod | 4.6.7 | Valida formulários, respostas da API e variáveis de ambiente |

**Por que Next.js:** interface, API e service worker em um só projeto e um só container, que é o
que REQ-PLA-03 pede.

**Por que não o TypeScript 7 e o ESLint 10:** o `eslint-config-next` 16.5.3 usa o
`typescript-eslint` 8, que só aceita TypeScript `<6.1.0`, e os plugins `react`, `import` e
`jsx-a11y`, que declaram suporte até o ESLint 9. Usar as versões mais novas exigiria forçar
dependências ou abrir mão das regras do Next.

**Alternativas:**
- *Vite + SPA + API separada (Fastify/Hono):* o offline fica mais simples, mas são dois projetos
  para construir e publicar, com sessão entre origens.
- *React Router 7 (framework):* viável; perde por ter integração de PWA e auth menos documentada.
- *Monorepo:* sem ganho com um só app.

**Organização:** `src/app` (rotas), `src/server` (auth, banco, e-mail; protegido com `server-only`),
`src/offline` (snapshot, cache), `src/components` e `src/messages`. O adaptador de preços será
`src/server/pricing` e a câmera, `src/scan`. Esses dois só são criados nas changes deles; aqui fica
reservado o limite que REQ-INF-06 e REQ-PLA-10 exigem.

### 2. Banco: PostgreSQL 16 + Prisma 7

`prisma`, `@prisma/client` e `@prisma/adapter-pg`, todos em **7.10.1**.

**Atenção:** hoje a tag `latest` do pacote `prisma` aponta para `8.0.0-rc.45`, um release candidate,
enquanto a do `@prisma/client` aponta para 7.10.1. Um `npm install prisma` sem versão instala um par
incompatível. O adapter do Better Auth também só declara suporte até o Prisma 7.

O Prisma 7 exige um driver adapter, usa `prisma.config.ts` para a URL e não carrega o `.env`
sozinho. As migrations são SQL versionado em `prisma/migrations`.

**Alternativas:**
- *Drizzle:* mais leve e perto do SQL, bom candidato. O Prisma já é a stack proposta em
  `project.md`, e nada encontrado justifica trocar.
- *Prisma 8 RC:* não se baseia uma fundação em release candidate.
- *Prisma 6:* evitaria o driver adapter, mas já nasceria com uma migração de versão pendente.

### 3. Autenticação: Better Auth, só e-mail e senha

**Better Auth 1.7.31**, com sessão no banco via Prisma e o plugin `username`.

**Por quê:** cobre nativamente o que as specs pedem.

| Requisito | Configuração |
|---|---|
| Verificação de e-mail (REQ-AUT-02) | `requireEmailVerification: true`; login recusado até confirmar, com opção de reenviar o link |
| Recuperação (REQ-AUT-03) | Link válido por 1 hora |
| Senha antiga e sessões abertas deixam de valer | `revokeSessionsOnPasswordReset: true`. **O padrão da biblioteca é `false`** |
| Usuário único (REQ-AUT-04) | Índice único no banco. O nome é normalizado para minúsculas: `Victor` e `victor` são o mesmo |
| Hash (REQ-AUT-06) | scrypt, padrão da biblioteca, nativo do Node |
| Sessões (REQ-AUT-07) | Cookie `HttpOnly`, `Secure` em HTTPS e `SameSite=Lax`; 30 dias, renovados com o uso; botão "Sair" |
| Força bruta | Rate limit no banco. O IP só é lido do cabeçalho definido em `TRUSTED_IP_HEADER`; sem ele, o limite soma todos os acessos |

Regras do projeto:

- **O login é por e-mail.** O plugin também cria login por nome de usuário; essa rota é desligada.
- **O cadastro não revela se um e-mail já existe.** A resposta é a mesma, e o dono da conta recebe
  um aviso por e-mail. Já o nome de usuário duplicado é recusado com mensagem clara, porque é um
  identificador público (CA-AUT-02).
- **Senha:** de 8 a 128 caracteres, sem regras de composição.
- **A autorização acontece no servidor,** em uma função `requireUser()` chamada por toda leitura ou
  escrita, ou `withUser()` nas rotas de API (REQ-NF-05). Não há `proxy.ts`: `requireUser()` já leva
  ao login.
- **Nenhum cabeçalho de IP é confiável por padrão.** O Next repassa um `X-Forwarded-For` enviado pelo
  próprio cliente, e confiar nele anularia o limite. Ao publicar atrás de um proxy, é preciso definir
  `TRUSTED_IP_HEADER`; sem isso, muitas tentativas de uma pessoa bloqueiam o login de todas por até
  um minuto.
- **Links de recuperação não ficam legíveis no banco:** o identificador é guardado com hash.

**Alternativas:**
- *Auth.js/NextAuth (citado na stack proposta):* a v5 segue em beta e a v4 é a estável. O projeto
  passou para a equipe do Better Auth, que mantém correções. Com e-mail e senha, cadastro,
  verificação, recuperação e hash teriam de ser escritos por nós.
- *Implementação própria:* controle total, mas é o código de maior risco para manter sozinho.
- *Serviço externo (Clerk, Auth0, Supabase Auth):* cria dependência externa e contraria o "sobe com
  Docker em máquina limpa".

**Google OAuth no futuro:** contas externas usam a mesma tabela `Account`, então a change
`google-oauth` soma um provider sem migrar usuários.

### 4. E-mail: SMTP genérico + Mailpit no ambiente local

Uma interface `sendMail()` sobre **Nodemailer 10.6.10**, configurada só por `EMAIL_SERVER_*` e
`EMAIL_FROM`. Trocar de provedor vira trocar variáveis. Localmente e no CI, o **Mailpit** entra no
Compose, captura todas as mensagens e as exibe em uma página web; nada sai da máquina.

Links de verificação e recuperação nunca aparecem em log.

**Alternativa:** o SDK de um provedor (ex.: Resend) dá métricas melhores, mas amarra o código a uma
escolha que ainda depende de haver domínio (ver P2).

### 5. PWA: Serwist, com regras de cache escritas por nós

**Serwist 9.6.0**, com `@serwist/turbopack` (e `esbuild`, que ele usa para compilar o service
worker). A documentação do Next 16 o indica para cache offline e tem exemplo com Turbopack.

**O manifest** (`app/manifest.ts`) já nasce no nível de que o APK precisará: `id` estável,
`start_url`, `scope`, `display: standalone`, cores e ícones de 192 e 512 px, incluindo `maskable`.

**O que cada camada guarda:**

| Conteúdo | Onde | Regra |
|---|---|---|
| JS, CSS, ícones e a página `/offline` | Precache | Versionado a cada build |
| Dados da coleção | IndexedDB (Dexie 4.4.7) | Snapshot completo, trocado em uma transação |
| Imagens das cartas | Cache Storage | Baixadas na sincronização, não só quando vistas |
| HTML autenticado e `/api/*` | **Nunca em cache** | Só rede |

**Não usamos o `defaultCache` do Serwist.** Guardar páginas autenticadas poderia mostrar os dados de
uma conta a outra no mesmo aparelho (REQ-NF-05). Sem rede, a navegação cai em `/offline`: uma página
estática, sem dados embutidos, que lê o IndexedDB.

**Snapshot completo, e não incremental:** com cerca de 642 itens ele é pequeno, e a troca em uma
única transação evita estado parcial ou duplicado (REQ-NF-08). O formato tem número de versão e
leva a data da sincronização. Ele vem de `GET /api/colecao`, que responde uma coleção vazia até
`collection-core` ligar os dados reais; o contrato está em `src/lib/offline/snapshot.ts`. Preços, quando existirem, trazem fonte e data (REQ-PLA-07).

**As imagens cabem.** Em amostra de 16 cartas do Scryfall, o tamanho `normal` teve média de 82 KB:
cerca de **52 MB para 642 cartas** distintas. O servidor de imagens responde com
`Access-Control-Allow-Origin: *`, então dá para verificar cada resposta antes de guardá-la. O app
pede armazenamento persistente (`navigator.storage.persist()`) e mostra quantas imagens faltam.

**Ao sair da conta,** o snapshot e as imagens são apagados do aparelho; no servidor, nada é apagado
(REQ-AUT-07). Sessão expirada sem rede não apaga nada: a leitura offline continua.

**A cópia tem dono.** O aparelho guarda de qual conta é a cópia, e só essa conta pode gravar. Se outra
entrar, tudo é apagado antes; se a pessoa sair no meio de uma sincronização, nada mais é gravado.

**Atualização só com aceite.** A versão nova espera a pessoa tocar em "Atualizar". Não usamos o
`SerwistProvider`, que recarrega a página sempre que a conexão volta e apagaria formulários.

**Offline é só leitura:** um componente único desabilita ações de escrita e mostra "requer conexão".

**HTTPS:** service worker e câmera exigem contexto seguro. `localhost` é aceito no PC; para testar no
celular, usa-se um túnel HTTPS temporário, com a URL em `BETTER_AUTH_URL`.

**Alternativas:**
- *Service worker à mão:* sem dependência, mas teríamos de refazer precache e versionamento, onde os
  erros prendem usuários em versões antigas.
- *`next-pwa`:* baseado em webpack, enquanto o build padrão do Next 16 é Turbopack.
- *`experimental.useOffline` do Next:* trata quedas de conexão com o app aberto, não abertura em
  modo avião, e é experimental.
- *Só cache HTTP:* o navegador pode descartar a qualquer momento; não cumpre REQ-PLA-05.

### 6. Docker: imagem única e migrations em serviço separado

`Dockerfile` multi-stage sobre `node:24-slim`, com imagem final `standalone` e usuário sem root.

| Serviço | Papel |
|---|---|
| `db` | PostgreSQL 16, volume persistente (já existe) |
| `migrate` | Roda `prisma migrate deploy` e termina |
| `app` | Só inicia após `migrate` concluir com sucesso; healthcheck em `/api/health` |
| `mailpit` | Caixa de e-mail local |

**Por que separar `migrate`:** se a migration falhar, o app não sobe com o banco desatualizado, e a
imagem final não precisa carregar a CLI do Prisma. *Alternativa:* rodar no entrypoint do app. É um
serviço a menos, mas réplicas disputariam a migration.

**Rede:** no Compose, o app acessa o banco pelo host `db`, e não por `localhost`; por isso o Compose
monta a `DATABASE_URL` do container a partir de `POSTGRES_*`. As portas do banco e do Mailpit ficam
restritas a `127.0.0.1`.

**Variáveis:** o `.env.example` atual não tem `POSTGRES_PASSWORD`, que o Compose exige, e copiá-lo
como está não sobe o banco. Ele será corrigido, e `NEXTAUTH_*` passa a `BETTER_AUTH_SECRET` e
`BETTER_AUTH_URL`. As variáveis do Google saem até a change `google-oauth`. O app valida tudo ao
iniciar e falha com o nome da variável ausente, nunca com o valor.

### 7. Testes

| Nível | Ferramenta | Cobre |
|---|---|---|
| Unidade | Vitest 5.1.2 | Validações, snapshot, regras de cache (`fake-indexeddb`) |
| Integração | Vitest + PostgreSQL real | Conta, unicidade, sessões e tokens |
| Ponta a ponta | Playwright 1.66.1 (Chromium, desktop e viewport de celular) | Fluxos completos, com e-mail lido do Mailpit; modo offline |
| Manual | Android do dono do projeto | Instalação e modo avião |

O banco não é simulado: unicidade e transações são justamente o que precisa ser provado. O teste
offline roda sobre o build de produção, porque o service worker só faz sentido nele.

**Alternativas:** *Jest* exige mais configuração com TypeScript e ESM; *Cypress* tem suporte pior a
múltiplas abas e service workers.

### 8. CI: GitHub Actions

A cada push, em jobs paralelos:

1. **Qualidade:** ESLint, Prettier, `tsc --noEmit` e testes de unidade.
2. **Integração:** migrations e testes contra um serviço PostgreSQL.
3. **Ponta a ponta:** build e Playwright, com Mailpit.
4. **Docker:** build e `docker compose up` do zero, até `/api/health` responder.
5. **Segredos:** gitleaks sobre todo o histórico.
6. **Specs:** `openspec validate` da change.

Permissão só de leitura, actions fixadas por SHA e **nenhum segredo cadastrado no GitHub**: os
valores do CI são descartáveis e gerados na hora. O gitleaks não substitui a revisão do diff antes de
publicar (REQ-INF-07).

### 9. Idiomas: next-intl, só com pt-BR no MVP

**next-intl 4.17.4**, compatível com Next 16 e React 19, com um catálogo por idioma em
`src/messages/<idioma>.json`. No MVP existe só `pt-BR.json`.

- **Nenhum texto visível fica escrito no componente.** Isso vale para telas, erros, e-mails e a
  página `/offline`, cujos textos vão no precache.
- **Plurais, datas, números e valores** passam pela formatação da biblioteca, sem concatenar frases.
- **O servidor devolve códigos de erro,** e a interface os traduz.
- **A URL não leva o idioma.** O app é quase todo autenticado; a escolha futura será uma preferência
  do usuário, então os links não mudam quando houver outros idiomas.
- **O idioma da interface é independente do idioma da carta.** Trocar a interface não altera a cópia,
  a imagem nem o preço, que segue em R$.

Acrescentar inglês ou espanhol será criar o catálogo, a preferência do usuário e o seletor, em change
própria. No MVP não há seletor nem detecção do idioma do navegador.

**Alternativas:**
- *Módulo de textos próprio, sem biblioteca:* menos uma dependência, mas plurais e formatação teriam
  de ser refeitos quando chegar o segundo idioma.
- *`react-i18next`:* maduro, porém com mais configuração para Server Components.
- *Idioma na URL (`/en/...`):* útil para páginas públicas indexadas, que o app quase não tem.

## Risks / Trade-offs

- **[Serwist com Turbopack é menos rodado que com webpack]** → A integração é a primeira tarefa do PR
  de PWA. Se falhar, o plano B é `next build --webpack` com `@serwist/next`, sem mudar as regras de
  cache.
- **[O navegador pode apagar o cache offline sob pressão de espaço]** → Armazenamento persistente,
  contagem de imagens visível e nova sincronização ao reconectar.
- **[Service worker com defeito prende usuários em versão antiga]** → Aviso de "nova versão
  disponível" e teste de atualização entre dois builds.
- **[Better Auth concentra a segurança das contas]** → Versão fixada e testes sobre o comportamento
  (senha antiga recusada, sessão revogada), não sobre a biblioteca.
- **[TypeScript 6 e ESLint 9 não são os mais novos]** → Atualizar quando o `eslint-config-next`
  aceitar; não afeta o que é entregue.
- **[Offline sem coleção real pode esconder problemas]** → Ver P4.
- **[E-mail real sem domínio tem entrega pior]** → Ver P2.

## Migration Plan

Não há usuários nem dados a migrar. O `.env` local existente precisará das variáveis renomeadas; o
README trará o passo. O volume do banco pode ser mantido, porque ainda não tem tabelas.

Reversão: cada PR é revertível sozinho. Depois que houver dados, migrations são corrigidas com uma
nova migration, nunca editando uma já aplicada.

## Decisões do dono do projeto

Em todas vale a **opção A**, em 21/12/2026; P1 foi revista após a aprovação. As alternativas ficam
registradas.

### P1. Idioma da interface

**Decisão do dono do projeto em 21/12/2026:** pt-BR é o idioma principal. Outros idiomas, como
inglês e espanhol, entram depois do MVP (REQ-PLA-11 e REQ-PLA-12).

- **A. pt-BR agora, com estrutura de tradução desde o início (escolhida).** Usa `next-intl` com um
  único catálogo; ver a decisão 9.
- **B. Vários idiomas já no MVP.** Todo texto seria escrito e revisado mais de uma vez, em todas as
  changes.
- **C. pt-BR sem biblioteca de tradução.** Era a proposta inicial. Foi descartada quando os outros
  idiomas passaram a ser previstos, porque exigiria reescrever todas as telas depois.

### P2. Provedor de e-mail

| Opção | Exige domínio? | Observação |
|---|---|---|
| **A. Mailpit agora; provedor real junto com o deploy (escolhida)** | Não | Tudo é desenvolvido e testado. Só não envia para caixas reais |
| B. Resend | Sim | Plano gratuito de 100 por dia. Sem domínio, só envia para o e-mail da própria conta |
| C. Brevo (SMTP) | Na prática, sim | Plano gratuito de 300 por dia. Sem domínio, troca o remetente por um endereço genérico dela |
| D. SMTP do Gmail com senha de app | Não | Serve para uso próprio; expõe o endereço pessoal como remetente |

Como o código fala SMTP, a escolha não altera nada nele. Quando houver domínio, a sugestão é B.

### P3. Fatiamento em commits e PRs

O README hoje diz "um PR = uma change".

- **A. Cinco PRs pequenos em sequência (escolhida):** (1) design e specs, (2) base do app e CI,
  (3) banco e Docker, (4) contas, (5) PWA e offline. Cada um deixa `main` funcionando. Exige ajustar
  a regra para: *uma change pode ter vários PRs; um PR nunca mistura changes*.
- **B. Um PR único com commits organizados.** Mantém a regra, mas a revisão fica grande demais
  justamente na parte de segurança.
- **C. Separar o offline em uma change `offline-read`,** possibilidade já prevista em `project.md`, e
  fazer o resto como em A.

### P4. Aceite da leitura offline sem coleção

CA-PLA-01 pede ver a coleção em modo avião, mas a coleção só nasce em `collection-core`.

- **A. Base aqui, aceite lá (escolhida).** Esta change entrega e testa o mecanismo com dados de
  exemplo, só nos testes. `collection-core` ganha uma tarefa: ligar os dados reais e validar
  CA-PLA-01 no celular.
- **B. Mover todo o offline** para uma change depois de `collection-core` (equivale a P3-C).
- **C. Antecipar um modelo mínimo de coleção.** Invade o escopo de `collection-core`.

O mesmo vale para requisitos do delta que dependem de outras changes: câmera negada (REQ-PLA-08, em
`scan-continuous`), preço offline (REQ-PLA-07) e adaptador de preços (REQ-INF-06), ambos em
`pricing-ligamagic`. Aqui só se garante que a arquitetura não os impede.

### P5. Specs e deltas incompatíveis com o arquivamento

Situação encontrada antes deste design, com os itens 2 e 3 corrigidos no PR 1:

1. Os requisitos dos deltas são `ADDED` e **já existem** nas specs permanentes; a CLI avisa que
   recusará o arquivamento.
2. As **14 specs permanentes falham** em `openspec validate`: os cenários estão em listas, e a CLI
   espera títulos `#### Scenario:`.
3. O delta de `platform` está **defasado**: faltam REQ-PLA-10 e o cenário de edição offline, ambos
   [MVP] e já presentes na spec permanente.

- **A. Um PR só de formato antes do código (escolhida):** converter as 14 specs sem mudar regra
  nenhuma, atualizar o delta de `platform` e arquivar com `openspec archive --skip-specs`, já que as
  specs permanentes contêm o conteúdo.
- **B. Retirar das specs permanentes os requisitos do MVP** e deixar cada change adicioná-los ao ser
  arquivada. É o fluxo clássico do OpenSpec, mas elas deixariam de mostrar o produto completo.
- **C. Deixar para o fim da change.** Não bloqueia o código, mas o CI não poderá validar as specs.
