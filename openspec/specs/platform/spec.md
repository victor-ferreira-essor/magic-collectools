# Spec: platform — Plataforma, PWA e modo offline

## Purpose

Definir os papéis do PC (navegador) e do celular (app instalado ou navegador), a estratégia
de PWA instalável e o modo offline — somente leitura no MVP, com gerenciamento no app final.
Fonte: PDF cap. 11 (HU-PLA-01..04, RN-PLA-01..08, CA-PLA-01..03) e cap. 14.5 (RN-FUT-13,
app nativo).

## Requirements

### Requirement: PC via navegador, com funcionalidade completa [MVP]

- **ID:** REQ-PLA-01
- **Rastreabilidade:** HU-PLA-01 · RN-PLA-01 · CA-PLA-03
- **Texto:** O sistema SHALL ser acessível no PC exclusivamente via navegador, com
  funcionalidade completa de organização, busca, decks e preços. WHEN o usuário abre o app
  no navegador do PC, THEN todas as tarefas de coleção, decks, busca, preços e
  importação/exportação são executáveis sem instalar nada.
- **Scenario:** Organizar no PC sem instalar nada
  - **Dado** um usuário no navegador do PC
  - **Quando** ele organiza coleção e decks, busca cartas e confere preços
  - **Então** todas as tarefas são executáveis sem instalar nada

### Requirement: Celular via app instalado ou navegador; scan completo é do app instalado [MVP]

- **ID:** REQ-PLA-02
- **Rastreabilidade:** HU-PLA-02 · RN-PLA-02
- **Texto:** O sistema SHALL ser acessível no celular via app instalado ou via navegador. WHEN
  o acesso é pelo navegador do celular, THEN é aceito que ele não tenha todas as
  funcionalidades do app instalado — em especial, o scan contínuo completo é do app
  instalado.
- **Scenario:** App instalado no celular
  - **Dado** um usuário com o app instalado no celular
  - **Quando** ele escaneia e consulta a coleção fora de casa, em lojas e eventos
  - **Então** o scan contínuo completo funciona

### Requirement: Um único código como PWA instalável [MVP]

- **ID:** REQ-PLA-03
- **Rastreabilidade:** RN-PLA-03
- **Texto:** O sistema SHALL usar a estratégia de um único código como PWA instalável. WHEN
  o PWA se mostrar incapaz de entregar o scan, THEN — e somente então, com evidência — o
  app nativo separado entra em avaliação (REQ-PLA-09).
- **Scenario:** PWA como única base
  - **Dado** o app em desenvolvimento
  - **Quando** ele é instalado no celular
  - **Então** funciona como PWA instalável, com o mesmo código do PC

### Requirement: Offline no MVP é somente leitura [MVP]

- **ID:** REQ-PLA-04
- **Rastreabilidade:** HU-PLA-03 · RN-PLA-04 · CA-PLA-01 · CA-PLA-02
- **Texto:** O sistema SHALL permitir, no MVP, offline somente leitura: visualizar a coleção,
  ver as imagens das cartas e buscar na coleção, com as informações das cartas. WHEN o
  aparelho está offline no MVP, THEN os botões de edição da coleção estão indisponíveis ou
  claramente sinalizados como "requer conexão", sem perda de dados ao tentar usá-los.
  Gerenciar (criar, editar, alocar, escanear para a coleção) offline fica para o app final
  (REQ-PLA-06).
- **Scenario:** Coleção offline em modo avião
  - **Dado** o aparelho em modo avião, com o app instalado
  - **Quando** o usuário abre o app
  - **Então** vê a coleção sincronizada, abre o detalhe de uma carta com sua imagem e a encontra pela busca na coleção
- **Scenario:** Edição offline indisponível no MVP
  - **Dado** o aparelho offline no MVP
  - **Quando** o usuário tenta editar a coleção
  - **Então** a edição está indisponível ou sinalizada como "requer conexão", sem perda de dados

### Requirement: Dados e imagens da coleção em cache local [MVP]

- **ID:** REQ-PLA-05
- **Rastreabilidade:** RN-PLA-05
- **Texto:** O sistema SHALL manter dados da coleção e imagens das cartas em cache local no
  dispositivo. WHEN o aparelho está offline, THEN a imagem de uma carta da coleção não pode
  depender de rede para ser exibida.
- **Scenario:** Imagem offline
  - **Dada** uma carta da coleção com imagem em cache
  - **Quando** o usuário abre seu detalhe offline
  - **Então** a imagem é exibida sem rede

### Requirement: Gerenciamento offline com sincronização [Pós-MVP]

- **ID:** REQ-PLA-06
- **Rastreabilidade:** HU-PLA-04 · RN-PLA-06
- **Texto:** O sistema SHALL permitir, no app final, alterar a coleção offline, com
  sincronização ao voltar a conexão. WHEN houver conflito de sincronização, THEN ele é
  resolvido por regra explícita definida na change correspondente, sempre preservando o dado
  mais recente do usuário e avisando em caso de conflito real.
- **Scenario:** Sincronização ao reconectar
  - **Dada** uma alteração feita offline
  - **Quando** a conexão volta
  - **Então** a alteração é sincronizada, preservando o dado mais recente do usuário

### Requirement: Preços offline são do último cache [MVP]

- **ID:** REQ-PLA-07
- **Rastreabilidade:** RN-PLA-07 · REQ-PRE-08
- **Texto:** O sistema SHALL exibir offline os preços do último cache, com data visível.
  WHEN o aparelho está offline, THEN nenhum preço é buscado ou "estimado".
- **Scenario:** Preço offline com data
  - **Dado** o aparelho offline
  - **Quando** o usuário vê o preço de uma carta
  - **Então** vê o último preço em cache, com sua data

### Requirement: Câmera indisponível explica o motivo e oferece adição manual [MVP]

- **ID:** REQ-PLA-08
- **Rastreabilidade:** RN-PLA-08
- **Texto:** O sistema SHALL, se a câmera não estiver disponível ou a permissão for negada,
  explicar o motivo e oferecer a adição manual pela busca, sem travar.
- **Scenario:** Permissão de câmera negada
  - **Dada** a permissão de câmera negada
  - **Quando** o usuário abre o scan
  - **Então** o app explica o motivo e oferece a adição manual pela busca

### Requirement: App nativo só se o PWA não entregar o scan [Pós-MVP]

- **ID:** REQ-PLA-09
- **Rastreabilidade:** RN-FUT-13
- **Texto:** O sistema SHALL avaliar app nativo, em change própria, somente se testes com
  cartas reais mostrarem que o PWA não entrega o scan contínuo exigido em REQ-SCA-01.
- **Scenario:** PWA insuficiente com evidência
  - **Dado** testes com cartas reais mostrando que o PWA não entrega o scan contínuo
  - **Quando** a decisão é reavaliada
  - **Então** o app nativo é avaliado em change própria
