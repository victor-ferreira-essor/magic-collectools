# Spec: scan — Scan contínuo por câmera

## Purpose

Definir o scan de cartas pela câmera em modo contínuo, sem botão de fotografar, com feedback
sonoro e visual, correção na hora e desfazer do último lote. O scan é sempre de uma carta por
vez; várias cartas na mesma foto estão fora do escopo. Nenhuma foto de câmera é salva. Fonte:
PDF cap. 7 (HU-SCA-01..04, RN-SCA-01..10, CA-SCA-01..03) e Apêndice A.

**Critério de aceite do MVP:** o scan contínuo deve funcionar no **app instalado no celular**,
testado com cartas reais, antes de o MVP ser considerado pronto. Scan apenas no navegador do
celular não satisfaz este requisito.

## Requirements

### Requirement: Scan contínuo sem botão de captura [MVP]

- **ID:** REQ-SCA-01
- **Rastreabilidade:** HU-SCA-01 · RN-SCA-01 · CA-SCA-01
- **Texto:** O sistema SHALL identificar cartas em modo contínuo, sem botão de captura por
  carta. WHEN o usuário mostra uma carta à câmera, THEN o ciclo é: identificação automática
  → feedback sonoro e visual → carta adicionada → aguardar a carta seguinte.
- **Scenario:** Pilha de cartas em sequência
  - **Dada** uma sessão de scan aberta
  - **Quando** o usuário mostra 10 cartas em sequência sem tocar na tela
  - **Então** as 10 são identificadas e adicionadas, cada uma com feedback sonoro e visual

### Requirement: Scan sempre de uma carta por vez [MVP]

- **ID:** REQ-SCA-02
- **Rastreabilidade:** RN-SCA-02
- **Texto:** O sistema SHALL escanear sempre uma carta por vez. Várias cartas na mesma foto
  estão fora do escopo e NÃO devem ser implementadas sem reabrir essa decisão.
- **Scenario:** Uma carta por vez
  - **Dada** uma sessão de scan aberta
  - **Quando** o usuário mostra uma carta à câmera
  - **Então** o sistema identifica apenas aquela carta

### Requirement: Foto da câmera processada só em memória e descartada [MVP]

- **ID:** REQ-SCA-03
- **Rastreabilidade:** RN-SCA-03 · CA-SCA-02
- **Texto:** O sistema SHALL processar a imagem capturada pela câmera apenas em memória para
  identificação e descartá-la em seguida. WHEN qualquer sessão de scan termina, THEN nenhuma
  foto de câmera existe no armazenamento do sistema — no banco, no disco ou em backup.
- **Scenario:** Auditoria pós-scan
  - **Dada** uma sessão de scan concluída
  - **Quando** o armazenamento é inspecionado
  - **Então** só há referências às imagens oficiais das cartas

### Requirement: Imagem exibida é sempre a oficial, nunca a foto capturada [MVP]

- **ID:** REQ-SCA-04
- **Rastreabilidade:** RN-SCA-04
- **Texto:** O sistema SHALL exibir a carta escaneada sempre com a imagem oficial obtida da
  fonte de dados (Scryfall/Moxfield), nunca com a foto capturada.
- **Scenario:** Carta escaneada com imagem oficial
  - **Dada** uma carta identificada pelo scan
  - **Quando** ela é exibida ao usuário
  - **Então** a imagem é a oficial da fonte de dados, não a foto capturada

### Requirement: Destino e atributos padrão do lote antes ou durante a sessão [MVP]

- **ID:** REQ-SCA-05
- **Rastreabilidade:** HU-SCA-03 · RN-SCA-05
- **Texto:** O sistema SHALL permitir definir, antes ou durante a sessão de scan, o destino
  (só coleção, ou coleção + deck específico) e os atributos padrão do lote (foil, condição,
  idioma, local de guarda), aplicados a cada carta identificada.
- **Scenario:** Scan direto para um deck
  - **Dada** uma sessão de scan com destino em um deck específico
  - **Quando** o usuário mostra cartas à câmera
  - **Então** cada carta identificada entra na coleção e no deck indicado

### Requirement: Alocação pelo scan avisa sem bloquear [MVP]

- **ID:** REQ-SCA-06
- **Rastreabilidade:** RN-SCA-06 · REQ-DEC-03 · REQ-DEC-04
- **Texto:** O sistema SHALL aplicar, ao alocar pelo scan a um deck, as mesmas regras dos
  decks (REQ-DEC-03 e REQ-DEC-04). WHEN não houver cópias livres, THEN o sistema avisa
  mostrando em qual outro deck a carta já está, mas aloca mesmo assim.
- **Scenario:** Scan para deck sem cópias livres
  - **Dada** uma carta sem cópias livres, já presente em outro deck
  - **Quando** o usuário a escaneia com destino a um segundo deck
  - **Então** o aviso mostra o outro deck e a carta é alocada mesmo assim

### Requirement: Correção da identificação na hora [MVP]

- **ID:** REQ-SCA-07
- **Rastreabilidade:** HU-SCA-04 · RN-SCA-07 · CA-SCA-03
- **Texto:** O sistema SHALL permitir corrigir uma identificação incorreta na hora, trocando
  a impressão (edição/foil) antes de confirmar. WHEN a correção é confirmada, THEN o item
  errado não permanece na coleção.
- **Scenario:** Correção de edição
  - **Dada** uma identificação errada
  - **Quando** o usuário corrige a edição e confirma
  - **Então** a coleção contém somente a impressão correta

### Requirement: Desfazer o último lote de scan [MVP]

- **ID:** REQ-SCA-08
- **Rastreabilidade:** HU-SCA-04 · RN-SCA-08
- **Texto:** O sistema SHALL permitir desfazer o último lote de scan por completo, removendo
  todos os itens adicionados naquela sessão.
- **Scenario:** Desfazer lote
  - **Dada** uma sessão de scan concluída
  - **Quando** o usuário desfaz o último lote
  - **Então** todos os itens adicionados naquela sessão são removidos

### Requirement: Correção manual explícita para foil e dupla face [MVP]

- **ID:** REQ-SCA-09
- **Rastreabilidade:** RN-SCA-09
- **Texto:** O sistema SHALL oferecer caminho explícito de correção manual da impressão para
  cartas foil e de dupla face — os erros de identificação mais prováveis.
- **Scenario:** Carta foil identificada errado
  - **Dada** uma carta foil identificada como não-foil
  - **Quando** o usuário abre a correção manual
  - **Então** ele pode trocar a impressão para a versão foil correta

### Requirement: Tecnologia de identificação a validar na change [MVP]

- **ID:** REQ-SCA-10
- **Rastreabilidade:** RN-SCA-10
- **Texto:** O sistema SHALL usar, como tecnologia proposta, OCR do nome com correspondência
  na base do Scryfall, a validar na change do scan. WHEN a decisão técnica final for tomada,
  THEN ela fica no design dessa change, mantidas as regras REQ-SCA-01..09.
- **Scenario:** Decisão técnica registrada
  - **Dada** a change do scan
  - **Quando** a tecnologia de identificação é escolhida
  - **Então** a decisão está registrada no design da change, sem alterar as regras de comportamento
