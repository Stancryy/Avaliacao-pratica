# 📋 Relatório de Implantação de Sistema - Avaliação Prática

Sistema completo com arquitetura **Full Stack**, composto por **Frontend (React)**, **Backend (Node.js/Express)** e **Banco de Dados Relacional (PostgreSQL + Sequelize)**, com autenticação via JWT, gerenciamento de vagas e mural de postagens.

---

## 🔗 Links de Implantação (Deploy)

* **Frontend (Vercel):** [https://avaliacao-pratica-one.vercel.app](https://avaliacao-pratica-one.vercel.app/)
* **Repositório GitHub:** [https://github.com/Stancryy/Avaliacao-pratica](https://github.com/Stancryy/Avaliacao-pratica)
* **Backend / API (Render):** [https://avaliacao-pratica-o3ul.onrender.com](https://avaliacao-pratica-o3ul.onrender.com)

---

## 🏗️ 1. Implantação do Banco de Dados

* **SGBD:** PostgreSQL
* **ORM:** Sequelize (Node.js)
* **Hospedagem em Nuvem:** Render PostgreSQL / Neon / Supabase (acessível via `DATABASE_URL` com suporte a SSL).

### Estrutura das Tabelas (Modelagem):
1. **`Users`**: Armazena os usuários cadastrados.
   * `id` (INTEGER, PK, Auto-increment)
   * `nome` (STRING)
   * `idade` (INTEGER)
   * `email` (STRING, Unique)
   * `senha` (STRING)
2. **`Posts`**: Mural de postagens com interação de curtidas.
   * `id` (INTEGER, PK, Auto-increment)
   * `titulo` (STRING)
   * `texto` (TEXT)
   * `curtidas` (INTEGER, default 0)
   * `minhaCurtida` (BOOLEAN, default false)
   * `userID` (INTEGER, FK referenciando `Users.id`)
3. **`Vagas`**: Cadastro e listagem de vagas de emprego.
   * `id` (INTEGER, PK, Auto-increment)
   * `titulo` (STRING)
   * `descricao` (TEXT)
   * `salario` (FLOAT)
   * `dataLimite` (STRING)

### Carga Inicial de Dados (Seed via CSV):
* O banco de dados foi populado a partir dos arquivos [vagas.csv](file:///c:/Users/matheus_araujo151/Documents/Avaliacao-pratica/vagas.csv) e [post.csv](file:///c:/Users/matheus_araujo151/Documents/Avaliacao-pratica/post.csv), garantindo dados pré-cadastrados para testes imediatos após a sincronização do Sequelize (`db.sequelize.sync()`).

---

## ⚙️ 2. Implantação do Backend (API REST)

* **Tecnologia:** Node.js com Express e ES Modules (`type: module`).
* **Segurança:** Autenticação por token **JWT** (JSON Web Token) e senhas protegidas.
* **Hospedagem:** Render (Web Service).

### Variáveis de Ambiente (`server/.env`):
```env
PORT=5000
DATABASE_URL=postgresql://usuario:senha@host:5432/nomedobanco
JWT_SECRET=sua_chave_secreta_jwt
# Para desenvolvimento local alternativo:
DB_NAME=postgres
DB_USER=postgres
DB_PASS=senai
DB_HOST=localhost
```

### Configurações de Deploy no Backend:
* Suporte a porta dinâmica via `process.env.PORT || 5000`.
* Conexão flexível: conecta localmente ou na nuvem caso exista `DATABASE_URL` com `ssl: { require: true, rejectUnauthorized: false }`.
* Comando de inicialização configurado em `package.json`: `npm start` -> `node server.js`.

---

## 💻 3. Implantação do Frontend

* **Tecnologia:** React (SPA) com React Router v7 e Axios.
* **Hospedagem:** Vercel ([https://avaliacao-pratica-one.vercel.app](https://avaliacao-pratica-one.vercel.app/)).

### Integração e Configuração:
* O frontend se comunica com a API backend através de um cliente Axios centralizado ([client/src/api.js](file:///c:/Users/matheus_araujo151/Documents/Avaliacao-pratica/client/src/api.js)), utilizando a variável de ambiente:
  ```env
  REACT_APP_API_URL=https://avaliacao-pratica-o3ul.onrender.com
  ```
* Configuração do [vercel.json](file:///c:/Users/matheus_araujo151/Documents/Avaliacao-pratica/vercel.json) para roteamento SPA sem erros de 404 ao recarregar a página:
  ```json
  {
    "buildCommand": "cd client && npm install && CI=false npm run build",
    "outputDirectory": "client/build",
    "rewrites": [
      { "source": "/(.*)", "destination": "/index.html" }
    ]
  }
  ```

---

## 📖 4. API Reference (Rotas da API)

#### Autenticação & Usuários
| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `POST` | `/registrar` | ❌ Não | Cadastra um novo usuário (`nome`, `idade`, `email`, `senha`) |
| `POST` | `/login` | ❌ Não | Autentica o usuário e retorna o token JWT |
| `GET` | `/painel` | 🔒 Sim (JWT) | Retorna dados do usuário autenticado |

#### Vagas
| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `GET` | `/vagas` | ❌ Não | Lista todas as vagas de emprego cadastradas |

#### Posts
| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `GET` | `/posts` | ❌ Não | Retorna a lista de todos os posts com informações do autor |
| `POST` | `/posts` | 🔒 Sim (JWT) | Cria uma nova postagem associada ao usuário logado |
| `PUT` | `/posts/:id/curtir`| ❌ Não | Incrementa ou atualiza a contagem de curtidas do post |

---

## 🛠️ 5. Como Rodar o Projeto Localmente (Run Locally)

### Pré-requisitos
* [Node.js](https://nodejs.org/) instalado (v18+)
* [PostgreSQL](https://www.postgresql.org/) instalado e rodando localmente

### 1. Clonar o Repositório
```bash
git clone https://github.com/Stancryy/Avaliacao-pratica.git
cd Avaliacao-pratica
```

### 2. Configurar e Executar o Backend
```bash
cd server
npm install
# Crie o arquivo .env conforme o exemplo acima
npm start
```
O servidor estará rodando em: `http://localhost:5000`

### 3. Configurar e Executar o Frontend
Em outro terminal:
```bash
cd client
npm install
npm start
```
A aplicação abrirá no seu navegador em: `http://localhost:3000`

---

## 🤝 6. Suporte e Autoria

Projeto desenvolvido por **Matheus Araújo** como parte da Avaliação Prática.

Em caso de dúvidas ou problemas na execução, entre em contato via repositório no GitHub ou e-mail institucional.
