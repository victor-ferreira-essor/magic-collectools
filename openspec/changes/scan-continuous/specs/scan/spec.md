# Delta: scan (change scan-continuous)

## ADDED Requirements

### Requirement: Scan contínuo sem botão de captura [MVP]

O sistema SHALL identificar cartas em modo contínuo, sem botão de captura por carta: mostrar
a carta → identificação automática → feedback sonoro e visual → carta adicionada → aguardar
a carta seguinte. (REQ-SCA-01 · HU-SCA-01 · RN-SCA-01 · CA-SCA-01)

#### Scenario: Pilha de cartas em sequência

- **Dada** uma sessão de scan aberta
- **Quando** o usuário mostra 10 cartas em sequência sem tocar na tela
- **Então** as 10 são identificadas e adicionadas, cada uma com feedback sonoro e visual

### Requirement: Scan sempre de uma carta por vez [MVP]

O sistema SHALL escanear sempre uma carta por vez; várias cartas na mesma foto estão fora do
escopo. (REQ-SCA-02 · RN-SCA-02)

#### Scenario: Uma carta por vez

- **Dada** uma sessão de scan aberta
- **Quando** o usuário mostra uma carta à câmera
- **Então** o sistema identifica apenas aquela carta

### Requirement: Foto da câmera processada só em memória e descartada [MVP]

O sistema SHALL processar a imagem capturada apenas em memória para identificação e
descartá-la em seguida; nenhuma foto de câmera existe no armazenamento do sistema.
(REQ-SCA-03 · RN-SCA-03 · CA-SCA-02)

#### Scenario: Auditoria pós-scan

- **Dada** uma sessão de scan concluída
- **Quando** o armazenamento é inspecionado
- **Então** só há referências às imagens oficiais das cartas

### Requirement: Imagem exibida é sempre a oficial, nunca a foto capturada [MVP]

O sistema SHALL exibir a carta escaneada sempre com a imagem oficial obtida da fonte de
dados (Scryfall/Moxfield), nunca com a foto capturada. (REQ-SCA-04 · RN-SCA-04)

#### Scenario: Carta escaneada com imagem oficial

- **Dada** uma carta identificada pelo scan
- **Quando** ela é exibida ao usuário
- **Então** a imagem é a oficial da fonte de dados, não a foto capturada

### Requirement: Destino e atributos padrão do lote antes ou durante a sessão [MVP]

O sistema SHALL permitir definir, antes ou durante a sessão, o destino (só coleção, ou
coleção + deck específico) e os atributos padrão do lote (foil, condição, idioma, local de
guarda). (REQ-SCA-05 · HU-SCA-03 · RN-SCA-05)

#### Scenario: Scan direto para um deck

- **Dada** uma sessão de scan com destino em um deck específico
- **Quando** o usuário mostra cartas à câmera
- **Então** cada carta identificada entra na coleção e no deck indicado

### Requirement: Alocação pelo scan avisa sem bloquear [MVP]

O sistema SHALL aplicar, ao alocar pelo scan a um deck, as regras REQ-DEC-03 e REQ-DEC-04:
sem cópias livres, avisa mostrando em qual outro deck a carta já está, mas aloca mesmo
assim. (REQ-SCA-06 · RN-SCA-06)

#### Scenario: Scan para deck sem cópias livres

- **Dada** uma carta sem cópias livres, já presente em outro deck
- **Quando** o usuário a escaneia com destino a um segundo deck
- **Então** o aviso mostra o outro deck e a carta é alocada mesmo assim

### Requirement: Correção da identificação na hora [MVP]

O sistema SHALL permitir corrigir uma identificação incorreta na hora, trocando a impressão
(edição/foil) antes de confirmar; o item errado não permanece na coleção. (REQ-SCA-07 ·
HU-SCA-04 · RN-SCA-07 · CA-SCA-03)

#### Scenario: Correção de edição

- **Dada** uma identificação errada
- **Quando** o usuário corrige a edição e confirma
- **Então** a coleção contém somente a impressão correta

### Requirement: Desfazer o último lote de scan [MVP]

O sistema SHALL permitir desfazer o último lote de scan por completo, removendo todos os
itens adicionados naquela sessão. (REQ-SCA-08 · HU-SCA-04 · RN-SCA-08)

#### Scenario: Desfazer lote

- **Dada** uma sessão de scan concluída
- **Quando** o usuário desfaz o último lote
- **Então** todos os itens adicionados naquela sessão são removidos

### Requirement: Correção manual explícita para foil e dupla face [MVP]

O sistema SHALL oferecer caminho explícito de correção manual da impressão para cartas foil e
de dupla face. (REQ-SCA-09 · RN-SCA-09)

#### Scenario: Carta foil identificada errado

- **Dada** uma carta foil identificada como não-foil
- **Quando** o usuário abre a correção manual
- **Então** ele pode trocar a impressão para a versão foil correta

### Requirement: Tecnologia de identificação a validar na change [MVP]

O sistema SHALL usar, como tecnologia proposta, OCR do nome com correspondência na base do
Scryfall, a validar nesta change; a decisão final fica no design, mantidas as regras
REQ-SCA-01..09. (REQ-SCA-10 · RN-SCA-10)

#### Scenario: Decisão técnica registrada

- **Dada** a change do scan
- **Quando** a tecnologia de identificação é escolhida
- **Então** a decisão está registrada no design da change, sem alterar as regras de comportamento
