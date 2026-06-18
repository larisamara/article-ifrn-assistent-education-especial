# Nexus Edu Inclusivo - Plataforma de Apoio à Educação Especial

A plataforma **Nexus Edu Inclusivo** é uma solução para apoiar e gerenciar processos na área da educação especial. Este documento detalha a arquitetura técnica, decisões de negócio, diagramas de caso de uso e sequência, além de instruções de execução referentes ao **Baby Step 1 - Autenticação JWT**.

---

## 🛠️ Decisões Técnicas

A escolha das tecnologias baseou-se em escalabilidade, manutenibilidade e produtividade da equipe de desenvolvimento:

### 1. Backend: NestJS
* **Arquitetura Modular:** Facilita a escalabilidade do código à medida que novos requisitos (como CRUDs de Alunos) forem implementados.
* **Segurança e JWT:** Utilização de `@nestjs/passport` com `passport-jwt` para autenticação segura e robusta baseada em tokens.
* **Hash de Senha:** Uso de `bcrypt` com 10 rounds de salt para garantir que as senhas nunca sejam armazenadas em texto puro.
* **Persistência com TypeORM & PostgreSQL:** Mapeamento objeto-relacional estruturado utilizando um banco relacional ideal para transações e integridade dos dados.

### 2. Frontend: Angular
* **Arquitetura Core/Shared/Modules:** Separação clara de responsabilidades:
  * **Core:** Serviços de autenticação globais, guards, interceptores e modelos.
  * **Shared:** Módulo contendo os componentes do Angular Material compartilhados.
  * **Modules:** Telas do sistema agrupadas por domínio de negócio (ex: Auth, Dashboard).
* **Gerenciamento de Estado Reativo:** Utilização de `BehaviorSubject` (RxJS) no `AuthService` para expor o usuário autenticado e o token dinamicamente aos componentes.
* **Segurança (Interceptor e Guard):**
  * `AuthInterceptor` intercepta e anexa automaticamente o cabeçalho `Authorization: Bearer <token>` a todas as chamadas HTTP.
  * `AuthGuard` impede o acesso de usuários não logados a rotas protegidas (como `/dashboard`).
* **Design System (Angular Material):** Telas estilizadas focando em usabilidade, contraste de cores premium (gradientes suaves e modo escuro sofisticado) e acessibilidade.

---

## 💼 Decisões de Negócio

* **Perfis de Usuário (Roles):** Definição estrita das funções de **Professor**, **Coordenador** e **Gestor**, garantindo a restrição adequada de operações administrativas futuras.
* **Campos Opcionais no Cadastro:** Informações como `especializacao` e `telefone` são opcionais, permitindo um cadastro inicial ágil do usuário.
* **Controle de Usuário Ativo:** A flag `ativo` permite bloquear o acesso de usuários desativados sem apagar seus históricos do banco de dados.

---

## 📊 Diagramas de Arquitetura e Fluxos

### 1. Diagrama de Requisitos (Funcionais e Não Funcionais)
```mermaid
graph TD
    subgraph Requisitos Funcionais
        RF1[Registrar Usuário]
        RF2[Autenticar com E-mail e Senha]
        RF3[Proteger Rotas Privadas]
        RF4[Anexar JWT automaticamente nas Requisições]
        RF5[Logout da Sessão]
    end

    subgraph Requisitos Não Funcionais
        RNF1[Armazenamento Seguro de Senhas - Bcrypt]
        RNF2[Expiração de Token JWT - 1 dia]
        RNF3[Interface Responsiva e Acessível]
        RNF4[Persistência Relacional Integrada]
    end
```

### 2. Diagrama de Casos de Uso
```mermaid
graph TD
    %% Atores
    Prof((Professor))
    Coord((Coordenador))
    Gest((Gestor))

    %% Casos de Uso
    UC1[Registrar-se na Plataforma]
    UC2[Efetuar Login e Gerar JWT]
    UC3[Acessar o Painel / Dashboard]
    UC4[Fazer Logout]

    Prof --> UC1
    Prof --> UC2
    Prof --> UC3
    Prof --> UC4

    Coord --> UC2
    Coord --> UC3
    Coord --> UC4

    Gest --> UC2
    Gest --> UC3
    Gest --> UC4
```

### 3. Diagrama de Sequência de Autenticação
```mermaid
sequenceDiagram
    autonumber
    actor Usuario as Usuário
    participant Front as Frontend (Angular)
    participant Back as Backend (NestJS)
    participant DB as Banco de Dados (PostgreSQL)

    Usuario->>Front: Digita credenciais (e-mail/senha) e clica em "Entrar"
    Front->>Back: POST /api/auth/login
    Back->>DB: Busca usuário pelo e-mail
    DB-->>Back: Retorna dados do usuário (com hash de senha)
    Back->>Back: Compara senha usando Bcrypt
    alt Senha Válida
        Back->>Back: Assina Payload JWT
        Back-->>Front: Retorna { token, usuario } (Status 200)
        Front->>Front: Salva token e dados do usuário no localStorage
        Front->>Front: Atualiza Subjects (usuario$, token$)
        Front->>Usuario: Redireciona para /dashboard
    else Senha Inválida / E-mail não encontrado
        Back-->>Front: Retorna erro de credenciais (Status 401)
        Front->>Usuario: Exibe mensagem de erro e libera formulário
    end
```

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* Node.js v18 ou superior instalado.
* Um banco de dados PostgreSQL ativo.

### 1. Configurando o Banco de Dados
Crie um banco de dados vazio chamado `nexus_edu` no seu PostgreSQL.

### 2. Executando o Backend
1. Navegue para a pasta `backend`:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. O arquivo `.env` já está pré-configurado na raiz da pasta `backend`. Ajuste os valores de conexão se o seu PostgreSQL rodar em credenciais diferentes:
   ```env
   JWT_SECRET=super-secret-jwt-key-nexus-edu-inclusivo-2026
   JWT_EXPIRES_IN=1d
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_DATABASE=nexus_edu
   PORT=3000
   ```
4. Suba o servidor em modo de desenvolvimento:
   ```bash
   npm run start:dev
   ```
O servidor estará rodando em `http://localhost:3000/api`.

### 3. Executando o Frontend
1. Abra outro terminal e navegue para a pasta `frontend`:
   ```bash
   cd frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor do Angular:
   ```bash
   npm run start
   ```
A aplicação estará acessível em `http://localhost:4200/`.

---

## 🧪 Roteiro de Testes Manuais

1. **Tentativa de Acesso Direto:** Abra o navegador em `http://localhost:4200/dashboard`. O sistema deve redirecionar você automaticamente para `http://localhost:4200/login`.
2. **Cadastro de Usuário (via Postman/Insomnia):**
   * Envie uma requisição `POST` para `http://localhost:3000/api/auth/register` com o corpo:
     ```json
     {
       "nome": "Professor Minora",
       "email": "minora@escola.com",
       "senha": "123",
       "role": "professor",
       "especializacao": "Autismo",
       "telefone": "84999999999"
     }
     ```
   * O backend deve salvar e retornar o usuário criado sem expor a senha.
3. **Login do Usuário:**
   * Na tela de login do navegador (`http://localhost:4200/login`), insira o e-mail cadastrado e uma senha errada. O sistema deve validar no front (tamanho de senha) ou retornar erro 401 exibindo um aviso amigável.
   * Insira a senha correta e clique em "Entrar". O sistema fará a autenticação, salvará os dados no `localStorage` e redirecionará você para o `/dashboard`.
4. **Verificação de Acesso Protegido:**
   * No painel, verifique se seu nome e cargo aparecem no topo direito.
   * Faça atualizações de página. A sessão deve se manter ativa.
5. **Logout:**
   * Clique em "Sair" na barra lateral. O sistema deve limpar os dados armazenados localmente e redirecionar para `/login`.