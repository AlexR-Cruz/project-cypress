# 🧪 Cypress E2E, API & Database Automation Suite

![Cypress Tests](https://github.com/AlexR-Cruz/project-cypress/actions/workflows/cypress-ci.yml/badge.svg)
![Cypress Version](https://img.shields.io/badge/cypress-13.x-brightgreen)
![Node Version](https://img.shields.io/badge/node-%3E%3D20.x-blue)
![Database](https://img.shields.io/badge/database-PostgreSQL-blue)

Projeto de automação de testes cobrindo testes de ponta a ponta (E2E), integração com APIs REST e validação direta em banco de dados (PostgreSQL). A execução é automatizada em uma pipeline de CI/CD no GitHub Actions, que sobe um contêiner Docker do PostgreSQL a cada *push* ou *pull request*.

---

## 🚀 Funcionalidades e arquitetura

- **Interface (E2E):** fluxos de Login, Catálogo de Produtos e Checkout, usando o padrão **Page Object Model (POM)** para reutilização e fácil manutenção.
- **Testes de API (`cy.request`):** validação de endpoints REST e login via API (custom command) para ganhar velocidade na execução.
- **Validação de banco de dados:** queries SQL executadas com `cy.task` em um banco **PostgreSQL**, com Setup e Teardown dos dados de teste.
- **Integração contínua (CI/CD):** pipeline no **GitHub Actions** com PostgreSQL em contêiner Docker, o que garante execução isolada e repetível na nuvem.
- **Configuração segura:** nenhuma credencial fica no código. A conexão com o banco é lida da variável `DB_URL`.

---

## 🛠️ Tecnologias

- [Cypress](https://www.cypress.io/): framework de automação de testes
- [JavaScript / Node.js](https://nodejs.org/): linguagem e ambiente de execução
- [PostgreSQL](https://www.postgresql.org/): banco de dados relacional
- [GitHub Actions](https://github.com/features/actions): pipeline de CI/CD
- [Docker](https://www.docker.com/): contêiner do banco no CI e no ambiente local

---

## 📂 Estrutura do projeto

```text
├── .github/
│   └── workflows/
│       └── cypress-ci.yml            # Pipeline de CI/CD (GitHub Actions)
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js               # Autenticação (sucesso e cenários de erro)
│   │   ├── products.cy.js            # Catálogo e carrinho
│   │   ├── checkout.cy.js            # Fluxo completo de compra
│   │   ├── api_booking.cy.js         # Testes de API REST
│   │   └── database_validation.cy.js # Validações no PostgreSQL
│   ├── fixtures/                     # Massa de dados em JSON
│   └── support/
│       ├── commands.js               # Custom commands (ex.: login via API)
│       └── pages/                    # Page Objects (POM)
├── cypress.config.js                 # Configuração do Cypress e tasks de banco
├── cypress.env.example.json          # Modelo das variáveis de ambiente
└── package.json
```

---

## ⚙️ Como executar localmente

### Pré-requisitos

- Node.js 20 ou superior
- Git
- Docker (para o banco de dados local)

### Passo a passo

1. **Clone o repositório e instale as dependências:**

   ```bash
   git clone https://github.com/AlexR-Cruz/project-cypress.git
   cd project-cypress
   npm install
   ```

2. **Suba um PostgreSQL local com Docker:**

   ```bash
   docker run --name qa-postgres \
     -e POSTGRES_USER=qa_user \
     -e POSTGRES_PASSWORD=qa_passwordAa123 \
     -e POSTGRES_DB=qa_database \
     -p 5432:5432 -d postgres:15
   ```

3. **Configure a conexão com o banco.** Copie o arquivo de exemplo e ajuste se necessário:

   ```bash
   cp cypress.env.example.json cypress.env.json
   ```

   Conteúdo de `cypress.env.json` para o contêiner acima:

   ```json
   {
     "DB_URL": "postgresql://qa_user:qa_passwordAa123@localhost:5432/qa_database"
   }
   ```

   > O arquivo `cypress.env.json` está no `.gitignore` e nunca deve ser enviado ao repositório.

4. **Execute os testes:**

   - Modo gráfico (Test Runner):

     ```bash
     npx cypress open
     ```

   - Modo headless (terminal):

     ```bash
     npx cypress run
     ```

---

## 🔄 Integração contínua

A cada *push* ou *pull request*, o workflow `cypress-ci.yml`:

1. sobe um contêiner `postgres:15` com verificação de saúde;
2. instala as dependências e roda toda a suíte do Cypress;
3. em caso de falha, salva os screenshots como artefato da execução.

No CI, a variável `CYPRESS_DB_URL` aponta para o PostgreSQL do próprio workflow. Se você usar um banco externo, guarde a conexão em **GitHub Secrets** e nunca no código.

---

## 👤 Autor

**Alex Rodrigo Gomes da Cruz**: QA Engineer | Automação de Testes | Testes de API
[LinkedIn](https://linkedin.com/in/alex-rodrigo-gomes-da-cruz-311933187/)