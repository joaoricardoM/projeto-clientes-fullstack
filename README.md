# Projeto Clientes — Full-Stack (React + Node/Express + MySQL)

CRUD de clientes com filtros (**Código, Nome, Cidade, CEP**), paginação, ordenação por coluna e **autopreenchimento via CEP** (Enter/blur).  
Backend com **Express + MySQL2**, preparado para **Aiven MySQL com SSL (CA)**. Documentação da API em **Swagger**.

---

## Sumário
- [Stack](#stack)
- [Funcionalidades](#funcionalidades)
- [Como rodar (local)](#como-rodar-local)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Rodar com Docker](#rodar-com-docker)


## Stack

### 🖥️ Frontend
- React + Vite
- CSS
- Axios

### 🧠 Backend
- Node.js + Express
- MySQL2 + dotenv
- Swagger (documentação em `/docs`)
- Middleware para CORS, JSON e tratamento de erros

### 🗄️ Banco de Dados
- MySQL (compatível com Aiven + SSL)
- Migrations + Inserts iniciais (arquivo .sql incluso)

---

## Funcionalidades

✅ Listagem de clientes  
✅ Busca por Código, Nome, Cidade e CEP  
✅ Cadastro de novo cliente  
✅ Edição de cliente existente  
✅ Exclusão com confirmação via modal  
✅ Consulta de CEP automática via API pública  
✅ Layout responsivo e moderno  
✅ Backend com API REST e conexão MySQL  
✅ Integração com banco em nuvem (ex: Aiven)

---

### 🧾 CRUD de Clientes
- Criar, editar, excluir e listar clientes
- Preenchimento automático de dados ao digitar o CEP (via `viacep.com.br`)
- Ordenação por ID, Código, Nome, Cidade, CEP

### 🔍 Filtros
- Filtro por Código, Nome, Cidade e CEP
- Filtros podem ser combinados (ex: Nome + Cidade)

### 💅 UX/UI
- Interface moderna e responsiva (modo escuro)
- Notificações de sucesso/erro
- Campo de CEP busca ao pressionar **Enter**


### ⚙️ API
- Documentação Swagger acessível via `/docs`
- Tratamento de erros de banco de dados e validação


## como-rodar-local

### Pré-requisitos:
- Node.js (v18+)
- MySQL (ou banco Aiven compatível)
- Docker (opcional)

---

### 1️⃣ Clone o repositório
```bash
git clone https://github.com/joaoricardoM/projeto-clientes-fullstack.git
cd projeto-clientes-fullstack
````
## 1) Backend
```bash
cd backend
cp .env.example .env      # edite com suas credenciais de banco
npm install
npm run migrate           # cria a tabela
npm run seed              # popula com clientes iniciais
npm start
```

## 1) Frontend
```bash
cd ../frontend
npm install
npm run dev
```

### variáveis-de-ambiente
```bash
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=suasenha
DB_NAME=clientes

```

### rodar-com-docker
```bash
docker compose up --build
```

## Estrutura de Pastas

```bash
projeto-clientes-fullstack/
├── backend/
│   ├── src/
│   │   ├── certs/        
│   │   ├── routes/           # Lógicas das rotas
│   ├── .env.example
│   ├── server.js
│   ├── db.js
│   ├── Dockerfile
│   ├── swagger.json
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Componentes reutilizáveis
│   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── vite.config.ts
│   └── package.json
│
├── docker-compose.yml
├── .gitignore
└── README.md

## Possiveis Melhorias

✨ Validação de formulário com feedback visual  
✨ Autenticação com login e JWT  
✨ Exportação de dados em CSV  
✨ Upload de arquivos (ex: foto do cliente)  
✨ Testes automatizados com Jest (backend) e React Testing Library (frontend)  
✨ CI/CD com GitHub Actions ou GitLab CI  
✨ Deploy do frontend (Vercel/Netlify) e backend (Render/Heroku)

---

