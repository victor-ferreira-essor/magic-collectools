# Delta: auth (change mvp-foundation)

## ADDED Requirements

### Requirement: Cadastro com e-mail e senha [MVP]

O sistema SHALL permitir que um visitante crie uma conta com e-mail e senha. (REQ-AUT-01 ·
HU-AUT-01 · RN-AUT-01/02)

#### Scenario: Cadastro bem-sucedido

- **Dado** um e-mail ainda não cadastrado
- **Quando** o visitante cria a conta e confirma o e-mail
- **Então** ele consegue entrar e vê uma coleção vazia, pronta para importar ou escanear

### Requirement: Verificação de e-mail antes do primeiro uso completo [MVP]

O sistema SHALL exigir verificação de e-mail antes do primeiro uso completo de uma conta
criada com e-mail e senha. (REQ-AUT-02 · RN-AUT-04)

#### Scenario: Conta não verificada

- **Dado** uma conta recém-criada sem verificação
- **Quando** o usuário tenta usar o app por completo
- **Então** o sistema exige a verificação de e-mail antes de liberar o uso completo

### Requirement: Recuperação de senha por e-mail [MVP]

O sistema SHALL permitir redefinir a senha por link enviado ao e-mail cadastrado; ao usar o
link, o usuário define uma nova senha e a antiga deixa de funcionar. (REQ-AUT-03 ·
HU-AUT-03 · RN-AUT-04 · CA-AUT-03)

#### Scenario: Recuperação de acesso

- **Dado** um usuário que esqueceu a senha
- **Quando** ele solicita a recuperação e usa o link recebido
- **Então** define uma nova senha e a antiga deixa de funcionar

### Requirement: Nome de usuário único [MVP]

O sistema SHALL exigir um nome de usuário único em todo o sistema, única chave pública de
busca de amigos; e-mails não são usados para encontrar usuários. (REQ-AUT-04 · HU-AUT-04 ·
RN-AUT-05 · CA-AUT-02)

#### Scenario: Nome de usuário duplicado

- **Dado** um nome de usuário já existente
- **Quando** outro visitante tenta usá-lo
- **Então** o cadastro é recusado com mensagem clara, sem criar conta duplicada

### Requirement: Senhas com hash, nunca em texto puro [MVP]

O sistema SHALL guardar senhas apenas como hash com algoritmo adequado; nenhuma tela, log ou
exportação exibe senha. (REQ-AUT-06 · RN-AUT-03)

#### Scenario: Senha nunca exposta

- **Dado** um usuário cadastrado com e-mail e senha
- **Quando** qualquer tela, log ou exportação é gerada
- **Então** nenhuma senha é exibida

### Requirement: Sessões com expiração e encerramento pelo usuário [MVP]

O sistema SHALL ter sessões que expiram e que o usuário pode encerrar, sem apagar nenhum
dado da coleção. (REQ-AUT-07 · RN-AUT-07)

#### Scenario: Encerrar sessão sem perder dados

- **Dado** um usuário com sessão ativa
- **Quando** ele encerra a sessão
- **Então** nenhum dado da coleção é apagado

### Requirement: Credenciais externas só em variáveis de ambiente [MVP]

O sistema SHALL manter credenciais externas apenas em variáveis de ambiente, nunca no código
nem no repositório. (REQ-AUT-08 · RN-AUT-06)

#### Scenario: Nenhum segredo no repositório

- **Dado** o repositório público magic-collectools
- **Quando** o código é publicado
- **Então** nenhuma credencial externa existe no código nem no repositório
