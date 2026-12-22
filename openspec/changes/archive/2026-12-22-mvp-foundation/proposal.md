# Change: mvp-foundation

## Why

Sem repositório, sem ambiente de execução e sem contas, nada do resto do MVP pode ser
construído ou testado. Esta change cria a base: o repositório público `magic-collectools`, a
execução via Docker, a estrutura OpenSpec e a autenticação mínima do MVP (só e-mail e senha),
além da base PWA com leitura offline.

## What Changes

- Repositório público `magic-collectools` no GitHub, branch `main`, README com
  `docker compose up`, `.env.example` sem valores reais e GitHub Actions de lint/teste/build.
- Dockerfile + docker-compose (app + PostgreSQL), volume persistente, migrations na subida.
- Estrutura `openspec/` inicializada (`openspec init`), com este `project.md` e as specs.
- Auth só com e-mail e senha: cadastro, verificação de e-mail, recuperação de senha, nome de
  usuário único, senhas com hash, sessões com expiração. **Google OAuth NÃO entra aqui.**
- PWA instalável (um único código para PC e celular) com cache de dados e imagens para a
  leitura offline do MVP (visualizar coleção, ver imagens, buscar na coleção).
- Interface em pt-BR, com estrutura pronta para outros idiomas depois, e e-mail por SMTP, com Mailpit no ambiente local; o provedor real é
  escolhido junto com o deploy (decisões P1 e P2 em `design.md`).
- A base offline é entregue e testada aqui com dados de exemplo; o aceite com a coleção real
  (CA-PLA-01) fica em `collection-core` (decisão P4).

## Impact

- Specs afetadas: `auth` (nova), `infra` (nova), `platform` (nova, parte de leitura offline).
- Origem: PDF cap. 4, 11, 16, 17 · HU-AUT-01/03/04 · RN-AUT-01..07 · RN-INF-01..04/06/07 ·
  RN-PLA-01..05/07/08 · REQ-PLA-10/11.
- Fora desta change: Google OAuth, coleção, decks, scan, preços, busca, importação.
