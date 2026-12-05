# Tasks: mvp-foundation

## 1. Repositório e CI

- [ ] 1.1 Criar o repositório público `magic-collectools` no GitHub, branch `main`.
- [ ] 1.2 Adicionar README com como rodar (`docker compose up`) e `.env.example` sem valores reais.
- [ ] 1.3 Configurar GitHub Actions para lint/teste/build a cada push.

## 2. Docker e app base

- [ ] 2.1 Criar Dockerfile da aplicação e docker-compose (app + PostgreSQL).
- [ ] 2.2 Configurar volume persistente para o banco e migrations na subida do container.
- [ ] 2.3 Validar: em máquina limpa, `docker compose up` deixa o app acessível (CA-INF-01).

## 3. OpenSpec

- [ ] 3.1 Rodar `openspec init` no repo e commitar `openspec/project.md` e as specs.
- [ ] 3.2 Rodar `openspec validate` antes de considerar a change pronta.

## 4. Auth e-mail e senha

- [ ] 4.1 Cadastro com e-mail e senha, nome de usuário único, senhas com hash.
- [ ] 4.2 Verificação de e-mail (definir provedor de e-mail — pendência em aberto).
- [ ] 4.3 Recuperação de senha por link e sessões com expiração/encerramento.

## 5. PWA e leitura offline

- [ ] 5.1 PWA instalável com um único código (PC + celular).
- [ ] 5.2 Cache local de dados da coleção e imagens das cartas (service worker / IndexedDB).
- [ ] 5.3 Validar leitura offline: coleção, imagem e busca em modo avião (CA-PLA-01).

## 6. Validação

- [ ] 6.1 Revisão de segredos: nenhuma credencial no código ou no histórico (CA-INF-02).
- [ ] 6.2 Fechar idioma da interface (proposta: português) e provedor de e-mail.
