# Spec: friends-privacy — Amigos e privacidade

## Purpose

Definir amizades com aceite bilateral, a privacidade granular (coleção e cada deck liberados
separadamente, padrão privado) e a remoção de amizade com revogação imediata de acesso.
Bloqueio de usuários não foi definido e está fora desta spec. Fonte: PDF cap. 12
(HU-AMI-01..04, RN-AMI-01..08, CA-AMI-01..04).

## Requirements

### Requirement: Amizade exige aceite dos dois lados [Pós-MVP]

- **ID:** REQ-AMI-01
- **Rastreabilidade:** HU-AMI-01 · HU-AMI-02 · RN-AMI-01 · CA-AMI-01
- **Texto:** O sistema SHALL exigir aceite dos dois lados para a amizade: busca por nome de
  usuário → envio de convite → aceite do outro usuário. WHEN o convite ainda não foi aceito,
  THEN não há amizade nem qualquer acesso. Somente após o aceite os dois aparecem como
  amigos um do outro.
- **Scenario:** Convite aceito
  - **Dado** um convite enviado e ainda não aceito
  - **Quando** o destinatário abre o app
  - **Então** pode aceitar ou recusar; somente após o aceite os dois aparecem como amigos um do outro

### Requirement: Padrão é tudo privado; amigo novo não vê nada até liberar [Pós-MVP]

- **ID:** REQ-AMI-02
- **Rastreabilidade:** RN-AMI-02
- **Texto:** O sistema SHALL manter coleção e decks privados por padrão. WHEN um amigo é
  recém-aceito, THEN ele não vê nada até o dono liberar explicitamente.
- **Scenario:** Amigo recém-aceito sem liberação
  - **Dado** uma amizade recém-aceita
  - **Quando** o amigo abre o perfil do dono
  - **Então** não vê coleção nem decks

### Requirement: Liberação granular e separada por coleção e por deck [Pós-MVP]

- **ID:** REQ-AMI-03
- **Rastreabilidade:** HU-AMI-03 · RN-AMI-03 · CA-AMI-02
- **Texto:** O sistema SHALL permitir liberar, separadamente, a coleção e cada um dos decks
  para amigos. WHEN um deck é liberado, THEN a coleção não é liberada junto, e vice-versa.
- **Scenario:** Deck liberado, coleção não
  - **Dada** uma coleção não liberada e um deck liberado
  - **Quando** o amigo acessa o perfil
  - **Então** vê apenas aquele deck, sem nenhuma carta da coleção fora dele

### Requirement: Quem não é amigo não vê nada [Pós-MVP]

- **ID:** REQ-AMI-04
- **Rastreabilidade:** RN-AMI-04
- **Texto:** O sistema SHALL negar a quem não é amigo qualquer visão de coleção ou decks de
  outro usuário, em nenhuma tela, busca ou link direto.
- **Scenario:** Visitante de perfil
  - **Dado** um usuário que não é amigo
  - **Quando** ele tenta abrir a coleção ou um deck por tela, busca ou link direto
  - **Então** recebe acesso negado

### Requirement: Local de guarda só aparece via deck liberado [Pós-MVP]

- **ID:** REQ-AMI-05
- **Rastreabilidade:** RN-AMI-05 · CA-AMI-04
- **Texto:** O sistema SHALL mostrar o local de guarda para amigos somente quando a carta
  está em um deck liberado — nesse caso, o amigo vê em qual deck ela está. Pasta e caixa
  nunca aparecem para amigos.
- **Scenario:** Carta na caixa e carta em deck liberado
  - **Dada** uma carta guardada em uma caixa e outra alocada a um deck liberado
  - **Quando** o amigo vê as duas
  - **Então** só na segunda aparece a indicação do deck; na primeira, nenhum local é exibido

### Requirement: Remover amigo revoga o acesso na hora [Pós-MVP]

- **ID:** REQ-AMI-06
- **Rastreabilidade:** HU-AMI-04 · RN-AMI-06 · CA-AMI-03
- **Texto:** O sistema SHALL revogar o acesso imediatamente ao remover um amigo. WHEN a
  amizade é removida, THEN o ex-amigo deixa de ver coleção e decks antes liberados, e os
  interesses entre os dois são encerrados (ver spec `friend-interests`).
- **Scenario:** Amizade removida
  - **Dada** uma amizade removida
  - **Quando** o ex-amigo tenta abrir a coleção ou um deck antes liberado
  - **Então** recebe acesso negado imediatamente

### Requirement: Recusar convite não gera notificação detalhada de recusa [Pós-MVP]

- **ID:** REQ-AMI-07
- **Rastreabilidade:** RN-AMI-07
- **Texto:** O sistema SHALL NOT gerar notificação de "recusa" detalhada ao solicitante além
  do desaparecimento do convite pendente.
- **Scenario:** Convite recusado
  - **Dado** um convite recusado
  - **Quando** o solicitante verifica seus convites
  - **Então** vê apenas que o convite pendente desapareceu, sem motivo exposto

### Requirement: Bloqueio de usuários não está definido [Pós-MVP]

- **ID:** REQ-AMI-08
- **Rastreabilidade:** RN-AMI-08
- **Texto:** O sistema SHALL oferecer apenas a remoção de amizade como forma de encerrar o
  acesso. Bloqueio de usuários não foi definido e NÃO faz parte desta spec; se for desejado,
  entra como change sobre esta spec.
- **Scenario:** Sem bloqueio
  - **Dado** um usuário que deseja encerrar o acesso de outro
  - **Quando** ele usa as opções disponíveis
  - **Então** encontra apenas a remoção de amizade, não o bloqueio
