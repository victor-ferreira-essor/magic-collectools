# Delta: infra (change mvp-foundation)

## ADDED Requirements

### Requirement: Código no GitHub, repositório público magic-collectools [MVP]

O sistema SHALL viver no GitHub, no repositório público `magic-collectools`, com branch
principal `main`, README com instruções de execução e automação de lint/teste/build a cada
push. (REQ-INF-01 · RN-INF-01)

#### Scenario: Repositório público com CI

- **Dado** o repositório magic-collectools
- **Quando** um push é feito
- **Então** lint, teste e build rodam automaticamente

### Requirement: Aplicação roda a partir de containers Docker [MVP]

O sistema SHALL rodar a partir de containers Docker: Dockerfile da aplicação e docker-compose
com aplicação + PostgreSQL, volume persistente para o banco e migrations executadas na subida.
(REQ-INF-02 · RN-INF-02 · CA-INF-01)

#### Scenario: Subida em máquina limpa

- **Dada** uma máquina limpa com Docker
- **Quando** o repositório é clonado e o docker-compose é subido
- **Então** o app fica acessível no navegador, com o banco criado e as migrations aplicadas

### Requirement: Configuração sensível só por variáveis de ambiente [MVP]

O sistema SHALL fazer toda configuração sensível ou de ambiente por variáveis de ambiente; o
repositório contém apenas `.env.example`, sem valores reais. (REQ-INF-03 · RN-INF-03)

#### Scenario: Sem valores reais no repositório

- **Dado** o repositório publicado
- **Quando** seu conteúdo é inspecionado
- **Então** há apenas `.env.example`, sem valores reais

### Requirement: Adaptador de preços é módulo isolado [MVP]

O sistema SHALL manter o adaptador de preços como módulo isolado, com interface própria.
(REQ-INF-06 · RN-INF-06)

#### Scenario: Adaptador isolado

- **Dada** uma mudança no adaptador de preços
- **Quando** o restante do sistema é inspecionado
- **Então** nenhuma lógica da LigaMagic existe fora do adaptador

### Requirement: Revisão de segredos obrigatória antes de cada publicação [MVP]

O sistema SHALL passar por revisão de segredos obrigatória antes de cada publicação de código.
(REQ-INF-07 · RN-INF-07 · CA-INF-02)

#### Scenario: Histórico sem segredos

- **Dado** o histórico do repositório
- **Quando** ele é buscado por segredos
- **Então** nenhum segredo real é encontrado

### Requirement: Nenhum segredo no código ou no histórico do repositório [MVP]

O sistema SHALL NOT ter segredo no código ou no histórico do repositório; apenas variáveis
de ambiente e `.env.example` sem valores reais. (REQ-NF-06 · RN-NF-06)

#### Scenario: Repositório sem segredos

- **Dado** o código e o histórico do repositório
- **Quando** são inspecionados
- **Então** nenhum segredo existe neles
