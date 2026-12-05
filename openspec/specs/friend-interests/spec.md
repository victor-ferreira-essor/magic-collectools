# Spec: friend-interests — Interesses em cartas de amigos

## Purpose

Definir a declaração de interesse de um amigo em uma carta do dono, a escolha entre edição
específica ou qualquer edição, a resposta do dono com status, e as duas áreas do usuário:
"Interesses nas minhas cartas" e "Cartas de amigos que eu tenho interesse". Interesse não é
reserva, não bloqueia a carta e não é oferta de troca. Não há chat. Fonte: PDF cap. 13
(HU-INT-01..06, RN-INT-01..17, CA-INT-01..05) e cap. 14.5 (RN-FUT-12, cruzamento).

## Requirements

### Requirement: Só amigo aceito, só sobre carta que já pode ver [Pós-MVP]

- **ID:** REQ-INT-01
- **Rastreabilidade:** HU-INT-01 · RN-INT-01
- **Texto:** O sistema SHALL permitir declarar interesse somente a quem é amigo aceito do
  dono e somente sobre cartas que já pode ver (coleção ou deck liberados). WHEN não há
  visibilidade, THEN o botão de interesse nem aparece.
- **Scenario:** Carta não visível
  - **Dado** um amigo sem acesso a uma carta
  - **Quando** ele abre o detalhe da carta
  - **Então** o botão de interesse não aparece

### Requirement: Interesse padrão é na cópia específica [Pós-MVP]

- **ID:** REQ-INT-02
- **Rastreabilidade:** RN-INT-02
- **Texto:** O sistema SHALL registrar o interesse padrão na cópia específica: aquela
  impressão, com seus atributos (edição, foil, idioma).
- **Scenario:** Interesse na cópia específica
  - **Dado** um amigo declarando interesse
  - **Quando** ele confirma sem escolher "qualquer edição"
  - **Então** o interesse vale para aquela impressão específica

### Requirement: Popup de outras edições quando o dono tem mais de uma edição [Pós-MVP]

- **ID:** REQ-INT-03
- **Rastreabilidade:** HU-INT-02 · RN-INT-03 · CA-INT-01
- **Texto:** O sistema SHALL exibir, se o dono tiver mais de uma edição da mesma carta, ao
  declarar interesse, um popup: "[NOME DO DONO] tem outras edições desta carta. Deseja
  demonstrar interesse em qualquer edição desta carta?" WHEN o amigo escolhe, THEN a escolha
  ("só esta edição" ou "qualquer edição") fica registrada no interesse.
- **Scenario:** Popup de qualquer edição
  - **Dado** um dono com duas edições da mesma carta
  - **Quando** um amigo declara interesse em uma delas
  - **Então** o popup de outras edições aparece; escolhendo "qualquer edição", o interesse passa a exibir essa indicação

### Requirement: Quantidade do interesse é 1, podendo ser 2 se o dono tiver mais de uma cópia [Pós-MVP]

- **ID:** REQ-INT-04
- **Rastreabilidade:** RN-INT-04 · CA-INT-02
- **Texto:** O sistema SHALL usar quantidade 1 por padrão, podendo ser 2 somente se o dono
  tiver mais de uma cópia. WHEN a quantidade pedida superaria o que o dono possui, THEN o
  sistema limita e explica o motivo. Na edição específica, o limite é o total daquela edição;
  em "qualquer edição", o limite é o total somado de todas as edições dele.
- **Scenario:** Pedir 2 cópias com dono de 1 cópia
  - **Dado** um dono com apenas 1 cópia de uma carta
  - **Quando** o amigo tenta pedir 2
  - **Então** o sistema limita a 1 e explica o motivo

### Requirement: No máximo um interesse ativo por amigo por carta; pode editar ou retirar [Pós-MVP]

- **ID:** REQ-INT-05
- **Rastreabilidade:** RN-INT-05
- **Texto:** O sistema SHALL manter no máximo um interesse ativo por amigo por carta (por
  edição específica ou por "qualquer edição"). WHEN o amigo quiser, THEN ele pode editá-lo
  ou retirá-lo a qualquer momento.
- **Scenario:** Retirar interesse
  - **Dado** um interesse ativo
  - **Quando** o amigo o retira
  - **Então** o interesse deixa de existir como ativo

### Requirement: Interesse não é reserva, não bloqueia e não é oferta de troca [Pós-MVP]

- **ID:** REQ-INT-06
- **Rastreabilidade:** RN-INT-06
- **Texto:** O sistema SHALL NOT tratar o interesse como reserva, bloqueio ou oferta de
  troca. WHEN vários amigos têm interesse na mesma carta, THEN o dono pode concluir com quem
  quiser — ou com ninguém — e a carta continua livre.
- **Scenario:** Vários interessados na mesma carta
  - **Dados** três amigos interessados na mesma carta
  - **Quando** o dono decide
  - **Então** ele pode concluir com qualquer um deles, ou com ninguém

### Requirement: Dono responde com status [Pós-MVP]

- **ID:** REQ-INT-07
- **Rastreabilidade:** HU-INT-04 · RN-INT-07
- **Texto:** O sistema SHALL permitir ao dono responder cada interesse com um status: visto /
  disponível para troca / não disponível / concluído (trocado). WHEN o interesse é novo,
  THEN o status inicial é pendente, até o dono marcá-lo como visto.
- **Scenario:** Responder com status
  - **Dado** um interesse pendente
  - **Quando** o dono marca "disponível para troca"
  - **Então** o status do interesse passa a ser "disponível para troca"

### Requirement: Só o dono vê todos os interessados; cada amigo vê só o próprio [Pós-MVP]

- **ID:** REQ-INT-08
- **Rastreabilidade:** RN-INT-08 · CA-INT-03
- **Texto:** O sistema SHALL mostrar ao amigo interessado o status atualizado dos seus
  próprios interesses, e NÃO os interesses de outros amigos na mesma carta. WHEN o dono abre
  a área de interesses, THEN ele enxerga todos os interessados.
- **Scenario:** Amigo não vê outros interessados
  - **Dados** três amigos interessados na mesma carta
  - **Quando** um deles abre a carta
  - **Então** vê apenas o próprio interesse e seu status — nunca os outros dois

### Requirement: Notificações de interesse só dentro do app [Pós-MVP]

- **ID:** REQ-INT-09
- **Rastreabilidade:** HU-INT-03 · RN-INT-09 · RN-INT-14
- **Texto:** O sistema SHALL enviar notificações de interesse apenas dentro do app: sem e-mail
  e sem push, tanto para o aviso ao dono quanto para a mudança de status ao interessado. A
  notificação ao dono segue o formato: "Seu amigo [NOME DO AMIGO] tem interesse em [NOME DA
  CARTA] ([EDIÇÃO])" — ou equivalente quando o interesse for em qualquer edição.
- **Scenario:** Aviso ao dono sem e-mail ou push
  - **Dado** um amigo declarando interesse
  - **Quando** o dono recebe o aviso
  - **Então** o aviso está apenas dentro do app, no formato definido, sem e-mail ou push

### Requirement: Área do dono — "Interesses nas minhas cartas" [Pós-MVP]

- **ID:** REQ-INT-10
- **Rastreabilidade:** HU-INT-05 · RN-INT-11 · RN-INT-12 · RN-INT-13
- **Texto:** O sistema SHALL oferecer a área "Interesses nas minhas cartas", agrupada por
  carta, listando todos os amigos interessados com data, quantidade e tipo de interesse
  (edição específica ou qualquer edição). WHEN a carta estiver em um deck, THEN a área mostra
  em qual deck ela está. A área permite filtrar por carta, por amigo e por status, e mostra
  um contador (badge) de interesses ainda pendentes de visualização.
- **Scenario:** Área do dono agrupada por carta
  - **Dada** uma carta com interesses de dois amigos
  - **Quando** o dono abre "Interesses nas minhas cartas"
  - **Então** vê a carta agrupada, com cada amigo, data, quantidade, tipo de interesse e status

### Requirement: Área do interessado — "Cartas de amigos que eu tenho interesse" [Pós-MVP]

- **ID:** REQ-INT-11
- **Rastreabilidade:** HU-INT-06 · RN-INT-15 · RN-INT-16 · CA-INT-04
- **Texto:** O sistema SHALL oferecer a área "Cartas de amigos que eu tenho interesse",
  organizando os interesses do próprio usuário por amigo dono da carta: sob cada amigo, suas
  cartas, quantidades, tipo de interesse e o status respondido pelo dono. WHEN o dono muda o
  status para "disponível para troca", THEN o interessado vê o novo status nessa área,
  agrupado sob o nome desse dono, sem nenhum e-mail ou push. Nessa área, o usuário pode
  retirar um interesse ou ajustar sua quantidade dentro dos limites de REQ-INT-04, sem
  precisar navegar até a coleção do amigo.
- **Scenario:** Status atualizado na área do interessado
  - **Dado** um interesse com status "disponível para troca" dado pelo dono
  - **Quando** o interessado abre "Cartas de amigos que eu tenho interesse"
  - **Então** vê o novo status agrupado sob o nome desse dono, sem nenhum e-mail ou push

### Requirement: Encerramento automático do interesse [Pós-MVP]

- **ID:** REQ-INT-12
- **Rastreabilidade:** RN-INT-10 · RN-INT-17 · CA-INT-05
- **Texto:** O sistema SHALL encerrar o interesse automaticamente quando: o amigo o retira; o
  dono remove a carta da coleção ou zera sua quantidade; ou a amizade entre os dois é
  desfeita. WHEN a amizade é desfeita, THEN os interesses entre os dois somem das duas áreas
  ativas na mesma hora. WHEN a carta é removida ou zerada, THEN o interesse sai da lista
  ativa e o encerramento fica registrado no histórico da área do interessado.
- **Scenario:** Amizade desfeita encerra interesses
  - **Dada** uma amizade desfeita
  - **Quando** os dois abrem suas áreas de interesse
  - **Então** os interesses entre eles somem das duas áreas ativas na mesma hora

### Requirement: Cruzamento de interesses como sugestão de troca [Pós-MVP]

- **ID:** REQ-INT-13
- **Rastreabilidade:** RN-FUT-12
- **Texto:** O sistema SHALL sugerir o cruzamento, apenas como sugestão informativa nas áreas
  de interesse, quando o usuário tem interesse em cartas de um amigo e esse amigo tem
  interesse em cartas do usuário. WHEN a sugestão é exibida, THEN ela não cria proposta nem
  conversa.
- **Scenario:** Interesses mútuos
  - **Dado** um usuário com interesse em cartas de um amigo, e esse amigo com interesse em cartas do usuário
  - **Quando** o usuário abre as áreas de interesse
  - **Então** vê o cruzamento como oportunidade de troca, apenas como sugestão
