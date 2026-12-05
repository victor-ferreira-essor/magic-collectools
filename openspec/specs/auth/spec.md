# Spec: auth — Contas e autenticação

## Purpose

Definir como usuários criam conta, entram, recuperam o acesso e são identificados no app
multiusuário Magic Collectools. No MVP, só e-mail e senha; Google OAuth entra no app final.
Fonte: PDF cap. 4 (HU-AUT-01..04, RN-AUT-01..07, CA-AUT-01..03).

## Requirements

### Requirement: Cadastro com e-mail e senha [MVP]

- **ID:** REQ-AUT-01
- **Rastreabilidade:** HU-AUT-01 · RN-AUT-01 · RN-AUT-02 · CA-AUT-01
- **Texto:** O sistema SHALL permitir que um visitante crie uma conta com e-mail e senha.
  WHEN o visitante conclui o cadastro e confirma o e-mail, THEN ele consegue entrar e vê
  uma coleção vazia, pronta para importar ou escanear.
- **Scenario:** Cadastro bem-sucedido
  - **Dado** um e-mail ainda não cadastrado
  - **Quando** o visitante cria a conta e confirma o e-mail
  - **Então** ele consegue entrar e vê uma coleção vazia, pronta para importar ou escanear

### Requirement: Verificação de e-mail antes do primeiro uso completo [MVP]

- **ID:** REQ-AUT-02
- **Rastreabilidade:** HU-AUT-01 · RN-AUT-04
- **Texto:** O sistema SHALL exigir verificação de e-mail antes do primeiro uso completo de
  uma conta criada com e-mail e senha. WHEN a conta é criada, THEN o sistema envia um link
  de verificação ao e-mail cadastrado.
- **Scenario:** Conta não verificada
  - **Dado** uma conta recém-criada sem verificação
  - **Quando** o usuário tenta usar o app por completo
  - **Então** o sistema exige a verificação de e-mail antes de liberar o uso completo

### Requirement: Recuperação de senha por e-mail [MVP]

- **ID:** REQ-AUT-03
- **Rastreabilidade:** HU-AUT-03 · RN-AUT-04 · CA-AUT-03
- **Texto:** O sistema SHALL permitir redefinir a senha por link enviado ao e-mail cadastrado.
  WHEN o usuário usa o link recebido, THEN ele define uma nova senha e a antiga deixa de
  funcionar.
- **Scenario:** Recuperação de acesso
  - **Dado** um usuário que esqueceu a senha
  - **Quando** ele solicita a recuperação e usa o link recebido
  - **Então** define uma nova senha e a antiga deixa de funcionar

### Requirement: Nome de usuário único [MVP]

- **ID:** REQ-AUT-04
- **Rastreabilidade:** HU-AUT-04 · RN-AUT-05 · CA-AUT-02
- **Texto:** O sistema SHALL exigir um nome de usuário único em todo o sistema. WHEN outro
  visitante tenta usar um nome já existente, THEN o cadastro é recusado com mensagem clara,
  sem criar conta duplicada. O nome de usuário é a única chave pública de busca de amigos;
  e-mails não são usados para encontrar usuários.
- **Scenario:** Nome de usuário duplicado
  - **Dado** um nome de usuário já existente
  - **Quando** outro visitante tenta usá-lo
  - **Então** o cadastro é recusado com mensagem clara, sem criar conta duplicada

### Requirement: Login com Google OAuth [Pós-MVP]

- **ID:** REQ-AUT-05
- **Rastreabilidade:** HU-AUT-02 · RN-AUT-02
- **Texto:** O sistema SHALL permitir entrar com conta Google (OAuth) no app final. WHEN o
  usuário escolhe entrar com Google, THEN ele acessa o app sem criar senha. Esta
  funcionalidade NÃO deve ser implementada no MVP.
- **Scenario:** Entrada com Google (app final)
  - **Dado** um visitante com conta Google
  - **Quando** ele escolhe entrar com Google
  - **Então** ele acessa o app sem criar mais uma senha

### Requirement: Senhas com hash, nunca em texto puro [MVP]

- **ID:** REQ-AUT-06
- **Rastreabilidade:** RN-AUT-03
- **Texto:** O sistema SHALL guardar senhas apenas como hash com algoritmo adequado. WHEN
  qualquer tela, log ou exportação é gerada, THEN nenhuma senha aparece.
- **Scenario:** Senha nunca exposta
  - **Dado** um usuário cadastrado com e-mail e senha
  - **Quando** qualquer tela, log ou exportação é gerada
  - **Então** nenhuma senha é exibida

### Requirement: Sessões com expiração e encerramento pelo usuário [MVP]

- **ID:** REQ-AUT-07
- **Rastreabilidade:** RN-AUT-07
- **Texto:** O sistema SHALL ter sessões que expiram e que o usuário pode encerrar. WHEN o
  usuário encerra a sessão, THEN nenhum dado da coleção é apagado.
- **Scenario:** Encerrar sessão sem perder dados
  - **Dado** um usuário com sessão ativa
  - **Quando** ele encerra a sessão
  - **Então** nenhum dado da coleção é apagado

### Requirement: Credenciais externas só em variáveis de ambiente [MVP]

- **ID:** REQ-AUT-08
- **Rastreabilidade:** RN-AUT-06 · RN-INF-03
- **Texto:** O sistema SHALL manter credenciais externas (segredo OAuth do Google, chaves de
  e-mail) apenas em variáveis de ambiente. WHEN o código é publicado, THEN nenhuma credencial
  existe no código nem no repositório.
- **Scenario:** Nenhum segredo no repositório
  - **Dado** o repositório público magic-collectools
  - **Quando** o código é publicado
  - **Então** nenhuma credencial externa existe no código nem no repositório
