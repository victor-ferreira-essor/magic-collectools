# Delta: platform (change mvp-foundation)

> Esta change cobre também a leitura offline do MVP (a change `offline-read` proposta no PDF
> cap. 18 foi dobrada aqui; ver `openspec/project.md`).

## ADDED Requirements

### Requirement: PC via navegador, com funcionalidade completa [MVP]

O sistema SHALL ser acessível no PC exclusivamente via navegador, com funcionalidade completa
de organização, busca, decks e preços. (REQ-PLA-01 · HU-PLA-01 · RN-PLA-01)

#### Scenario: Organizar no PC sem instalar nada

- **Dado** um usuário no navegador do PC
- **Quando** ele organiza coleção e decks, busca cartas e confere preços
- **Então** todas as tarefas são executáveis sem instalar nada

### Requirement: Celular via app instalado ou navegador; scan completo é do app instalado [MVP]

O sistema SHALL ser acessível no celular via app instalado ou via navegador; o scan contínuo
completo é do app instalado. (REQ-PLA-02 · HU-PLA-02 · RN-PLA-02)

#### Scenario: App instalado no celular

- **Dado** um usuário com o app instalado no celular
- **Quando** ele escaneia e consulta a coleção fora de casa, em lojas e eventos
- **Então** o scan contínuo completo funciona

### Requirement: Um único código como PWA instalável [MVP]

O sistema SHALL usar a estratégia de um único código como PWA instalável no MVP, sem APK nesta
fase. (REQ-PLA-03 · RN-PLA-03)

#### Scenario: PWA como única base

- **Dado** o app em desenvolvimento
- **Quando** ele é instalado no celular
- **Então** funciona como PWA instalável, com o mesmo código do PC

### Requirement: Offline no MVP é somente leitura [MVP]

O sistema SHALL permitir, no MVP, offline somente leitura: visualizar a coleção, ver as
imagens das cartas e buscar na coleção. Os botões de edição ficam indisponíveis ou
sinalizados como "requer conexão", sem perda de dados. (REQ-PLA-04 · HU-PLA-03 · RN-PLA-04 ·
CA-PLA-01/02)

#### Scenario: Coleção offline em modo avião

- **Dado** o aparelho em modo avião, com o app instalado
- **Quando** o usuário abre o app
- **Então** vê a coleção sincronizada, abre o detalhe de uma carta com sua imagem e a encontra pela busca na coleção

#### Scenario: Edição offline indisponível no MVP

- **Dado** o aparelho offline no MVP
- **Quando** o usuário tenta editar a coleção
- **Então** a edição está indisponível ou sinalizada como "requer conexão", sem perda de dados

### Requirement: Dados e imagens da coleção em cache local [MVP]

O sistema SHALL manter dados da coleção e imagens das cartas em cache local no dispositivo;
offline, a imagem de uma carta da coleção não pode depender de rede. (REQ-PLA-05 · RN-PLA-05)

#### Scenario: Imagem offline

- **Dada** uma carta da coleção com imagem em cache
- **Quando** o usuário abre seu detalhe offline
- **Então** a imagem é exibida sem rede

### Requirement: Preços offline são do último cache [MVP]

O sistema SHALL exibir offline os preços do último cache, com data visível; nenhum preço é
buscado ou "estimado" offline. (REQ-PLA-07 · RN-PLA-07)

#### Scenario: Preço offline com data

- **Dado** o aparelho offline
- **Quando** o usuário vê o preço de uma carta
- **Então** vê o último preço em cache, com sua data

### Requirement: Câmera indisponível explica o motivo e oferece adição manual [MVP]

O sistema SHALL, se a câmera não estiver disponível ou a permissão for negada, explicar o
motivo e oferecer a adição manual pela busca, sem travar. (REQ-PLA-08 · RN-PLA-08)

#### Scenario: Permissão de câmera negada

- **Dada** a permissão de câmera negada
- **Quando** o usuário abre o scan
- **Então** o app explica o motivo e oferece a adição manual pela busca

### Requirement: Arquitetura preparada para o APK desde o MVP [MVP]

O sistema SHALL nascer preparado para o APK posterior, mesmo sem gerá-lo no MVP: manifest
completo com ícones instaláveis, service worker e offline bem feitos, acesso somente por HTTPS
e uma única camada de abstração para câmera e scan. (REQ-PLA-10 · decisão do dono do produto em
21/12/2026)

#### Scenario: Preparação sem APK no MVP

- **Dado** o MVP em desenvolvimento
- **Quando** o app é instalado no Android
- **Então** ele se instala como PWA completo, e nenhum APK é gerado nesta fase

### Requirement: Interface em pt-BR, preparada para outros idiomas [MVP]

O sistema SHALL ter o português do Brasil (pt-BR) como idioma principal da interface, dos e-mails
e das mensagens de erro, com todos os textos em catálogo de tradução, fora dos componentes.
(REQ-PLA-11 · decisão do dono do produto em 21/12/2026)

#### Scenario: Interface em pt-BR

- **Dado** um usuário no MVP
- **Quando** ele usa qualquer tela, mensagem de erro ou e-mail do app
- **Então** os textos do app estão em pt-BR
