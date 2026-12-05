# Spec: infra — Infraestrutura e requisitos não funcionais

## Purpose

Definir repositório, Docker, segredos, fontes de dados e os requisitos não funcionais do
produto (desempenho, confiabilidade, backup, privacidade, imagens, offline, acessibilidade e
observabilidade de preço). Metas numéricas fechadas (tempo máximo de resposta, tamanho máximo
de cache offline) não foram definidas no alinhamento: elas devem nascer nos designs das
changes correspondentes, medidas com a coleção real de 642 cartas, e não inventadas aqui.
Fonte: PDF cap. 15 (RN-NF-01..10) e cap. 16 (RN-INF-01..07, CA-INF-01..02).

## Requirements

### Requirement: Código no GitHub, repositório público magic-collectools [MVP]

- **ID:** REQ-INF-01
- **Rastreabilidade:** RN-INF-01 · CA-INF-01 · CA-INF-02
- **Texto:** O sistema SHALL viver no GitHub, no repositório público `magic-collectools`, com
  branch principal `main`, README com instruções de execução e automação de lint/teste/build
  a cada push.
- **Scenario:** Repositório público com CI
  - **Dado** o repositório magic-collectools
  - **Quando** um push é feito
  - **Então** lint, teste e build rodam automaticamente

### Requirement: Aplicação roda a partir de containers Docker [MVP]

- **ID:** REQ-INF-02
- **Rastreabilidade:** RN-INF-02 · CA-INF-01
- **Texto:** O sistema SHALL rodar a partir de containers Docker: Dockerfile da aplicação e
  docker-compose com aplicação + PostgreSQL, volume persistente para o banco e migrations
  executadas na subida. WHEN o app é subido em uma máquina limpa com Docker, THEN clonar o
  repositório e subir o docker-compose resulta no app acessível no navegador, com o banco
  criado e as migrations aplicadas, sem passos manuais adicionais além das variáveis de
  ambiente.
- **Scenario:** Subida em máquina limpa
  - **Dada** uma máquina limpa com Docker
  - **Quando** o repositório é clonado e o docker-compose é subido
  - **Então** o app fica acessível no navegador, com o banco criado e as migrations aplicadas

### Requirement: Configuração sensível só por variáveis de ambiente [MVP]

- **ID:** REQ-INF-03
- **Rastreabilidade:** RN-INF-03 · REQ-AUT-08
- **Texto:** O sistema SHALL fazer toda configuração sensível ou de ambiente por variáveis de
  ambiente. WHEN o repositório é publicado, THEN ele contém apenas `.env.example`, sem
  valores reais.
- **Scenario:** Sem valores reais no repositório
  - **Dado** o repositório publicado
  - **Quando** seu conteúdo é inspecionado
  - **Então** há apenas `.env.example`, sem valores reais

### Requirement: Destino de deploy não definido — não pode travar o MVP [MVP]

- **ID:** REQ-INF-04
- **Rastreabilidade:** RN-INF-04
- **Texto:** O sistema SHALL NOT depender de um destino de deploy definido para o desenho das
  changes do MVP. O destino de deploy (provedor, domínio) não está definido; Docker é o
  requisito e a escolha do destino é decisão futura.
- **Scenario:** MVP sem destino de deploy
  - **Dado** o MVP em desenvolvimento
  - **Quando** as changes são desenhadas
  - **Então** nenhuma delas depende de um destino de deploy definido

### Requirement: Base de cartas do Scryfall sincronizada e versionada [MVP]

- **ID:** REQ-INF-05
- **Rastreabilidade:** RN-INF-05
- **Texto:** O sistema SHALL sincronizar a base de cartas do Scryfall por processo próprio e
  versionado. WHEN uma carta é exibida no app, THEN ela corresponde a uma impressão existente
  nessa base, identificada por `scryfall_id`.
- **Scenario:** Carta corresponde à base
  - **Dada** uma carta exibida no app
  - **Quando** sua origem é verificada
  - **Então** ela corresponde a uma impressão existente na base do Scryfall, identificada por `scryfall_id`

### Requirement: Adaptador de preços é módulo isolado [MVP]

- **ID:** REQ-INF-06
- **Rastreabilidade:** RN-INF-06 · REQ-PRE-02
- **Texto:** O sistema SHALL manter o adaptador de preços como módulo isolado, com interface
  própria. WHEN busca, cache ou fallback mudam, THEN a lógica da LigaMagic não se espalha
  pelo restante do sistema.
- **Scenario:** Adaptador isolado
  - **Dada** uma mudança no adaptador de preços
  - **Quando** o restante do sistema é inspecionado
  - **Então** nenhuma lógica da LigaMagic existe fora do adaptador

### Requirement: Revisão de segredos obrigatória antes de cada publicação [MVP]

- **ID:** REQ-INF-07
- **Rastreabilidade:** RN-INF-07 · CA-INF-02
- **Texto:** O sistema SHALL passar por revisão de segredos obrigatória antes de cada
  publicação de código, como o repositório é público. WHEN o histórico do repositório é
  buscado, THEN nenhum segredo real é encontrado: nenhum token, chave ou dado pessoal do
  usuário pode entrar em commit.
- **Scenario:** Histórico sem segredos
  - **Dado** o histórico do repositório
  - **Quando** ele é buscado por segredos
  - **Então** nenhum segredo real é encontrado

### Requirement: Listagens e buscas sem espera perceptível [MVP]

- **ID:** REQ-NF-01
- **Rastreabilidade:** RN-NF-01
- **Texto:** O sistema SHALL responder listagens da coleção (centenas de cartas) e resultados
  de busca sem espera perceptível em uso normal, com paginação ou rolagem eficiente onde a
  lista for longa.
- **Scenario:** Listagem de centenas de cartas
  - **Dada** uma coleção de 642 cartas
  - **Quando** o usuário abre a listagem
  - **Então** ela responde sem espera perceptível

### Requirement: Ciclo do scan rápido o bastante para o ritmo do usuário [MVP]

- **ID:** REQ-NF-02
- **Rastreabilidade:** RN-NF-02
- **Texto:** O sistema SHALL manter o ciclo de identificação do scan rápido o bastante para o
  ritmo de "mostrar a carta seguinte". WHEN houver atraso, THEN ele é sinalizado
  visualmente, nunca com silêncio.
- **Scenario:** Atraso no scan sinalizado
  - **Dado** um atraso na identificação durante o scan
  - **Quando** o usuário aguarda
  - **Então** o atraso é sinalizado visualmente

### Requirement: Nenhuma operação em lote deixa a coleção em estado parcial sem avisar [MVP]

- **ID:** REQ-NF-03
- **Rastreabilidade:** RN-NF-03
- **Texto:** O sistema SHALL garantir que nenhuma operação de importação, scan em lote ou
  sincronização deixe a coleção em estado parcial sem avisar: ou o lote entra inteiro, ou o
  usuário vê exatamente o que entrou e o que falhou.
- **Scenario:** Lote parcial avisado
  - **Dada** uma importação com falhas em parte das linhas
  - **Quando** ela termina
  - **Então** o usuário vê exatamente o que entrou e o que falhou

### Requirement: Exportação é o mecanismo oficial de backup [MVP]

- **ID:** REQ-NF-04
- **Rastreabilidade:** RN-NF-04 · REQ-IMP-06
- **Texto:** O sistema SHALL manter a exportação CSV/JSON como mecanismo oficial de backup do
  usuário, funcionando independentemente de qualquer rotina interna do servidor.
- **Scenario:** Backup independente
  - **Dado** um usuário querendo backup
  - **Quando** ele exporta em CSV/JSON
  - **Então** o arquivo funciona como backup independentemente do servidor

### Requirement: Dados de um usuário nunca vazam para outro [MVP]

- **ID:** REQ-NF-05
- **Rastreabilidade:** RN-NF-05
- **Texto:** O sistema SHALL NOT vazar dados de um usuário para outro fora das regras das
  specs `friends-privacy` e `friend-interests` — incluindo buscas, links diretos, exportações
  e mensagens de erro.
- **Scenario:** Busca não vaza dados alheios
  - **Dado** um usuário buscando cartas
  - **Quando** os resultados são exibidos
  - **Então** nenhum dado de outro usuário aparece fora das regras de privacidade

### Requirement: Nenhum segredo no código ou no histórico do repositório [MVP]

- **ID:** REQ-NF-06
- **Rastreabilidade:** RN-NF-06 · REQ-INF-03 · REQ-INF-07
- **Texto:** O sistema SHALL NOT ter segredo (credenciais OAuth, chaves, senhas de banco) no
  código ou no histórico do repositório; apenas variáveis de ambiente e um arquivo
  `.env.example` sem valores reais.
- **Scenario:** Repositório sem segredos
  - **Dado** o código e o histórico do repositório
  - **Quando** são inspecionados
  - **Então** nenhum segredo existe neles

### Requirement: Fotos de câmera nunca persistidas; imagens oficiais por URL/ID [MVP]

- **ID:** REQ-NF-07
- **Rastreabilidade:** RN-NF-07 · REQ-SCA-03 · REQ-PLA-05
- **Texto:** O sistema SHALL NOT persistir fotos de câmera. Imagens oficiais são referenciadas
  por URL/identificador e cacheadas localmente para o offline.
- **Scenario:** Nenhuma foto de câmera persistida
  - **Dada** uma sessão de scan concluída
  - **Quando** o armazenamento é inspecionado
  - **Então** nenhuma foto de câmera existe nele

### Requirement: Offline não pode corromper nem duplicar dados ao sincronizar [MVP]

- **ID:** REQ-NF-08
- **Rastreabilidade:** RN-NF-08
- **Texto:** O sistema SHALL garantir que o modo offline de leitura (MVP) e de gerenciamento
  (final) não corrompa nem duplique dados ao sincronizar.
- **Scenario:** Sincronização sem duplicação
  - **Dada** uma sincronização após uso offline
  - **Quando** ela termina
  - **Então** nenhum dado foi corrompido ou duplicado

### Requirement: Feedback do scan não depende de um único sentido [MVP]

- **ID:** REQ-NF-09
- **Rastreabilidade:** RN-NF-09 · REQ-SCA-01
- **Texto:** O sistema SHALL oferecer, além do som, sempre confirmação visual da carta
  identificada no scan.
- **Scenario:** Feedback visual sempre presente
  - **Dada** uma carta identificada no scan
  - **Quando** o feedback é exibido
  - **Então** há confirmação visual além do som

### Requirement: Falhas do adaptador de preços visíveis como "preço de [data]" [MVP]

- **ID:** REQ-NF-10
- **Rastreabilidade:** RN-NF-10 · REQ-PRE-04
- **Texto:** O sistema SHALL registrar falhas do adaptador de preços de forma visível ao
  usuário na forma de "preço de [data]", nunca como erro silencioso.
- **Scenario:** Falha de preço visível
  - **Dada** uma falha do adaptador de preços
  - **Quando** o usuário vê o preço
  - **Então** vê "preço de [data]", nunca um erro silencioso
