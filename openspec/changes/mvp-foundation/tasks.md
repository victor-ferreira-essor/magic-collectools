# Tasks: mvp-foundation

> Segue o design aprovado em 21/12/2026. As marcas [P1] a [P5] remetem às decisões em `design.md`,
> e os grupos 2 a 6 correspondem aos cinco PRs definidos em P3.

## 1. Já concluído

- [x] 1.1 Criar o repositório público `magic-collectools` no GitHub, com `main` como branch padrão. Verificado pela API do GitHub em 21/12/2026.
- [x] 1.2 Adicionar o README com visão, escopo e regras de contribuição. Verificado: `README.md` versionado (a seção "Como rodar" é completada em 4.6).
- [x] 1.3 Adicionar `.env.example` sem valores reais e ignorar o `.env`. Verificado com `git check-ignore .env` (as variáveis faltantes entram em 4.5).
- [x] 1.4 Commitar `openspec/project.md`, as 14 specs permanentes e as 8 changes do MVP. Verificado com `git ls-files openspec`.
- [x] 1.5 Criar o `docker-compose.yml` com PostgreSQL 16, volume persistente e healthcheck. Verificado por leitura do arquivo; a subida do zero é testada em 4.7.

## 2. PR 1: design e specs

- [x] 2.1 Escrever `design.md` com decisões, alternativas e pendências. Verificar: `openspec status --change mvp-foundation` mostra todos os artefatos prontos.
- [x] 2.2 **Aprovação do design pelo dono do projeto**, com P1 a P5 respondidas. Verificar: respostas registradas em `design.md` e pendências de idioma e e-mail atualizadas em `openspec/project.md`.
- [x] 2.3 Commitar `openspec/config.yaml` e `openspec/changes/archive/.gitkeep`, hoje fora do Git. Verificar: `git status` limpo.
- [x] 2.4 [P5] Converter as 14 specs permanentes para o formato da CLI, sem alterar regras. Verificar: `openspec validate --all` sem erros, e o diff mostra os mesmos IDs `REQ-*` antes e depois.
- [x] 2.5 [P5] Incluir no delta de `platform` REQ-PLA-10 e o cenário de edição offline. Verificar: todo requisito [MVP] de `platform` citado na proposal está no delta.
- [x] 2.6 [P3] Ajustar no README a regra "um PR = uma change". Verificar: o texto permite vários PRs por change e proíbe misturar changes.
- [x] 2.7 [P4] Acrescentar em `collection-core/tasks.md` a ligação dos dados reais ao offline e a validação de CA-PLA-01 no celular. Verificar: a tarefa existe e cita CA-PLA-01.

## 3. PR 2: base do app e CI

- [x] 3.1 Criar o app Next.js com TypeScript e Tailwind, nas versões exatas do design, com `.nvmrc`. Verificar: `npm ci` sem avisos de peer dependency e `npm run build` com sucesso.
- [x] 3.2 Configurar ESLint, Prettier e `tsc` em modo estrito. Verificar: `npm run lint`, `npm run format:check` e `npm run typecheck` passam, e um erro proposital faz cada um falhar.
- [x] 3.3 [P1] Configurar o `next-intl` com o catálogo `pt-BR` e criar o layout base responsivo. Verificar: o lint recusa texto fixo em componente, e teste ponta a ponta abre a página inicial em desktop e celular, com `lang="pt-BR"`.
- [x] 3.4 Validar variáveis de ambiente na inicialização. Verificar: teste mostra que a falta de uma variável cita o nome dela e nunca imprime valores.
- [x] 3.5 Configurar Vitest e Playwright. Verificar: `npm test` e `npm run test:e2e` rodam ao menos um teste real cada.
- [ ] 3.6 Criar o workflow de CI com qualidade, ponta a ponta, gitleaks no histórico completo e `openspec validate`, com permissão de leitura e actions fixadas por SHA. Verificar: todos os jobs verdes no PR e nenhum segredo cadastrado no GitHub.
- [x] 3.7 Documentar no README os comandos de desenvolvimento. Verificar: cada comando foi executado como está escrito.

## 4. PR 3: banco e Docker

- [x] 4.1 Configurar o Prisma 7.10.1 com driver adapter e `prisma.config.ts`. Verificar: `prisma` e `@prisma/client` na mesma versão no lockfile e `prisma validate` com sucesso.
- [x] 4.2 Criar `/api/health`, que consulta o banco. Verificar: teste de integração recebe 200 com o banco no ar e 503 sem ele, sem detalhes internos na resposta.
- [x] 4.3 Criar o Dockerfile multi-stage e o `.dockerignore`. Verificar: a imagem compila, roda sem root e não contém `.env`.
- [x] 4.4 Acrescentar `migrate`, `app` e `mailpit` ao Compose, com `db` e `mailpit` restritos a `127.0.0.1`. Verificar: com uma migration inválida, `migrate` falha e o `app` não inicia.
- [x] 4.5 Corrigir o `.env.example`: incluir `POSTGRES_*`, trocar `NEXTAUTH_*` por `BETTER_AUTH_*` e remover as variáveis do Google. Verificar: copiar o arquivo e preencher só os campos indicados basta para subir tudo.
- [x] 4.6 Completar "Como rodar" no README, incluindo a atualização de um `.env` antigo. Verificar: seguir os passos em um clone novo funciona sem etapa extra.
- [ ] 4.7 Acrescentar ao CI os testes de integração com PostgreSQL e a subida do Compose do zero. Verificar: `/api/health` responde 200 no CI (CA-INF-01), e os dados persistem após `docker compose down` seguido de `up`.

## 5. PR 4: contas com e-mail e senha

- [ ] 5.1 Criar a migration das tabelas de usuário, sessão, conta, verificação e rate limit. Verificar: migration aplicada em banco vazio e índice único em `username` confirmado por teste.
- [ ] 5.2 [P2] Implementar `sendMail()` por SMTP e os modelos de mensagem, com textos no catálogo `pt-BR`. Verificar: teste lê a mensagem no Mailpit, e nenhum link aparece nos logs.
- [ ] 5.3 Implementar cadastro com e-mail, senha e nome de usuário. Verificar: testes cobrem nome duplicado com outra caixa de letras (CA-AUT-02), dois cadastros simultâneos com o mesmo nome e e-mail já existente sem revelar a conta.
- [ ] 5.4 Implementar a verificação de e-mail, com reenvio. Verificar: login recusado antes da confirmação e aceito depois, chegando a uma coleção vazia (CA-AUT-01).
- [ ] 5.5 Implementar login, logout e expiração de sessão, com login por nome de usuário desligado. Verificar: testes cobrem sessão encerrada, sessão expirada e a rota desligada.
- [ ] 5.6 Implementar a recuperação de senha. Verificar: a senha antiga e as sessões abertas deixam de funcionar (CA-AUT-03), e link usado ou vencido é recusado.
- [ ] 5.7 Criar `requireUser()` e aplicá-la às rotas protegidas. Verificar: chamadas sem sessão direto à API recebem 401, sem passar pelo `proxy.ts`.
- [ ] 5.8 Ativar o rate limit com armazenamento no banco. Verificar: tentativas repetidas de login recebem 429, e um `X-Forwarded-For` forjado não contorna o limite.
- [ ] 5.9 Garantir que senhas não vazem. Verificar: teste confere que o banco só tem o hash e que a senha não aparece em logs nem em respostas (REQ-AUT-06).
- [ ] 5.10 Confirmar que não há Google OAuth. Verificar: nenhum provider social configurado e nenhum botão ou variável correspondente.

## 6. PR 5: PWA e base offline

- [ ] 6.1 Integrar o Serwist ao build com Turbopack; se falhar, adotar o plano B do design e registrar lá. Verificar: o service worker ativa no build de produção.
- [ ] 6.2 Criar o manifest completo e os ícones, incluindo `maskable`. Verificar: `lang` é `pt-BR`, o Chrome oferece a instalação, e um teste confere os campos do manifest (REQ-PLA-10).
- [ ] 6.3 Definir as regras de cache, sem HTML autenticado nem `/api/*`. Verificar: teste inspeciona o Cache Storage após navegar com sessão ativa e não encontra nenhum dos dois.
- [ ] 6.4 Implementar o snapshot versionado no IndexedDB, com troca em uma transação. Verificar: testes cobrem interrupção no meio da troca e repetição sem duplicar itens (REQ-NF-08).
- [ ] 6.5 Implementar o download das imagens, com limite de paralelismo, armazenamento persistente e progresso. Verificar: teste com falha parcial mostra quantas faltam e completa na tentativa seguinte.
- [ ] 6.6 Criar a página `/offline` com lista, detalhe e busca, lendo dados de exemplo só nos testes. Verificar: teste ponta a ponta sem rede lista, busca e abre uma carta com imagem.
- [ ] 6.7 Criar o indicador de conexão e o componente que bloqueia escrita com "requer conexão". Verificar: teste ponta a ponta alterna a rede e confere os dois estados.
- [ ] 6.8 Apagar os dados locais ao sair e preservá-los com sessão expirada sem rede. Verificar: um segundo usuário no mesmo navegador não vê nada do primeiro.
- [ ] 6.9 Avisar quando houver nova versão. Verificar: teste com dois builds mostra o aviso e carrega o novo.
- [ ] 6.10 Documentar no README o teste no celular por túnel HTTPS. Verificar: o dono do projeto segue os passos, instala o app no Android e abre `/offline` em modo avião.

## 7. Verificação final da change

- [ ] 7.1 Repetir a subida em clone limpo e percorrer cadastro, confirmação, login, recuperação e instalação. Verificar: CA-INF-01 e CA-AUT-01 a 03 registrados no PR.
- [ ] 7.2 Revisar segredos no código e no histórico. Verificar: gitleaks sem achados e diff revisado manualmente (CA-INF-02).
- [ ] 7.3 Conferir cada requisito dos deltas contra o que foi entregue. Verificar: lista no PR aponta o teste de cada um ou a change que o completa (P4).

## Workflow follow-up

- Arquivar a change após a aprovação dos PRs, com `openspec archive --skip-specs` (P5).
- Seguir para `collection-core`, que conclui a validação offline com dados reais (P4).
