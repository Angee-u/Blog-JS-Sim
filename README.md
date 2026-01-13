# Blog – Plataforma de Blog com Node.js

Este projeto é uma **plataforma simples de blog**, desenvolvida com **Node.js, Express e EJS**, onde o usuário pode criar, visualizar, editar e excluir postagens.  
O objetivo principal é **aprendizado**, com foco em backend, rotas, renderização no servidor, upload de arquivos e noções básicas de segurança.

---

## Funcionalidades

- Criar posts de blog com:
  - Título
  - Descrição
  - Conteúdo em **Markdown**
  - Upload de imagem
- Conversão de Markdown para HTML
- Sanitização do HTML para evitar ataques XSS
- Edição de posts existentes
- Exclusão de posts
- Busca por posts (título, descrição ou conteúdo)
- URLs amigáveis usando slug
- Renderização no servidor com **EJS**
- Armazenamento em memória (sem banco de dados)

---

## 🛠️ Tecnologias Utilizadas

- **Node.js**
- **Express**
- **EJS** (template engine)
- **Multer** (upload de arquivos)
- **Marked** (Markdown para HTML)
- **DOMPurify + JSDOM** (sanitização de HTML)
- **Slugify** (URLs amigáveis)
- **Method-Override** (uso de PUT e DELETE em formulários)
- **Bootstrap** (layout e estilização)

---

## ▶️ Como Executar o Projeto

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/dev-blog.git
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Inicie o servidor
```bash
node app.js
```

### 4. Acesse no navegador
```txt
http://localhost:3000
```