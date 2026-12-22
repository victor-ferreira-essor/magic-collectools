# Delta: platform (change collection-management-ui)

## ADDED Requirements

### Requirement: Navegação fixa no celular com acesso central ao scan [MVP]

Nas telas autenticadas em um celular, o sistema SHALL manter uma navegação fixa no rodapé e destacar o acesso ao scan no centro dela. WHEN o scan ainda não está disponível no app, THEN tocar nesse acesso mostra um aviso e mantém o usuário na mesma tela. No PC, esta navegação inferior não é exibida.

- **ID:** REQ-PLA-13
- **Rastreabilidade:** HU-PLA-02 · RN-PLA-02 · decisão do dono do projeto em 22/12/2026

#### Scenario: Scan em destaque na navegação móvel

- **Dado** um usuário em uma tela autenticada no celular
- **Quando** a página termina de carregar
- **Então** a navegação permanece fixa no rodapé e apresenta o acesso ao scan em posição central e destacada

#### Scenario: Abrir o scan pela navegação móvel

- **Dado** um usuário vendo a navegação fixa no celular, com o scan já disponível no app
- **Quando** ele toca no acesso central ao scan
- **Então** o app abre a entrada da experiência de scan, cuja implementação pertence à change `scan-continuous`

#### Scenario: Scan ainda não disponível

- **Dado** um usuário vendo a navegação fixa no celular, antes de o scan existir no app
- **Quando** ele toca no acesso central ao scan
- **Então** vê um aviso de que o scan ainda não está disponível e continua na mesma tela
