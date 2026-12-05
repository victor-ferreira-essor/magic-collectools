# Spec: notifications — Notificações dentro do app

## Purpose

Definir que todas as notificações do produto existem apenas dentro do app — sem e-mail e sem
push — e como elas se apresentam (texto e contador). Fonte: PDF cap. 12 e 13 (RN-INT-09,
RN-INT-13, RN-INT-14, CA-INT-04) e cap. 18 (spec `notifications`).

## Requirements

### Requirement: Notificações apenas dentro do app [Pós-MVP]

- **ID:** REQ-NOT-01
- **Rastreabilidade:** RN-INT-09
- **Texto:** O sistema SHALL enviar notificações apenas dentro do app. WHEN qualquer evento
  notificável acontece, THEN nenhum e-mail e nenhum push é enviado.
- **Scenario:** Evento notificável sem e-mail ou push
  - **Dado** um evento notificável (convite, aceite, interesse, status)
  - **Quando** a notificação é gerada
  - **Então** ela existe apenas dentro do app

### Requirement: Aviso de interesse ao dono no formato definido [Pós-MVP]

- **ID:** REQ-NOT-02
- **Rastreabilidade:** RN-INT-14
- **Texto:** O sistema SHALL notificar o dono com o texto: "Seu amigo [NOME DO AMIGO] tem
  interesse em [NOME DA CARTA] ([EDIÇÃO])" — ou equivalente quando o interesse for em
  qualquer edição.
- **Scenario:** Texto do aviso de interesse
  - **Dado** um amigo declarando interesse em uma carta
  - **Quando** o dono abre as notificações
  - **Então** vê "Seu amigo [NOME] tem interesse em [NOME DA CARTA] ([EDIÇÃO])"

### Requirement: Contador de interesses pendentes de visualização [Pós-MVP]

- **ID:** REQ-NOT-03
- **Rastreabilidade:** RN-INT-13
- **Texto:** O sistema SHALL mostrar um contador (badge) de interesses ainda pendentes de
  visualização na área de interesses.
- **Scenario:** Badge de pendentes
  - **Dados** interesses ainda não visualizados pelo dono
  - **Quando** ele abre o app
  - **Então** vê o contador de interesses pendentes

### Requirement: Mudança de status notifica o interessado dentro do app [Pós-MVP]

- **ID:** REQ-NOT-04
- **Rastreabilidade:** RN-INT-09 · CA-INT-04
- **Texto:** O sistema SHALL notificar o interessado, dentro do app, quando o dono mudar o
  status de um interesse. WHEN o status muda, THEN o interessado vê o novo status em sua
  área, sem nenhum e-mail ou push.
- **Scenario:** Status alterado
  - **Dado** um interesse com status alterado pelo dono
  - **Quando** o interessado abre o app
  - **Então** vê a notificação dentro do app com o novo status
