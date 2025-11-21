# API Node.js + Express com Swagger

Uma API completa desenvolvida em Node.js + Express com documentação Swagger (OpenAPI 3.0).

🚀 **Projeto atualizado em 21/11/2025**

## 📁 Estrutura do Projeto

```
API_Swagger/
├── src/
│   ├── controllers/
│   │   ├── UsuarioController.js
│   │   └── ProdutoController.js
│   ├── models/
│   │   ├── Usuario.js
│   │   └── Produto.js
│   └── routes/
│       ├── usuarios.js
│       └── produtos.js
├── package.json
├── server.js
├── swagger.json
└── README.md
```

## 🚀 Como executar o projeto

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar o servidor
```bash
npm start
```

### 3. Acessar a documentação
Abra seu navegador e acesse:
- **Documentação Swagger**: http://localhost:3000/api-docs
- **API Base**: http://localhost:3000

## 📚 Endpoints Disponíveis

### 👥 Usuários

- **GET /usuarios** - Lista todos os usuários
- **POST /usuarios** - Cria um novo usuário
  - Body: `{ "nome": "string", "email": "string" }`

### 🛍️ Produtos

- **GET /produtos** - Lista todos os produtos
  - Query params opcionais:
    - `categoria` - Filtrar por categoria
    - `disponivel=true` - Apenas produtos disponíveis
- **GET /produtos/:id** - Busca produto por ID

## 🔧 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Swagger UI Express** - Interface da documentação
- **Nodemon** - Recarregamento automático (desenvolvimento)

## 📖 Documentação Swagger

A documentação completa da API está disponível em `/api-docs` e inclui:

- Descrição detalhada de todos os endpoints
- Schemas dos modelos de dados
- Exemplos de requests e responses
- Códigos de status HTTP
- Interface interativa para testar os endpoints

## 🌟 Funcionalidades

- ✅ Documentação automática com Swagger UI
- ✅ Validação de dados de entrada
- ✅ Tratamento de erros
- ✅ Respostas padronizadas em JSON
- ✅ Filtros de busca para produtos
- ✅ Validação de email único para usuários

## 🔄 Scripts NPM

- `npm start` - Inicia o servidor em modo produção
- `npm run dev` - Inicia o servidor com nodemon (modo desenvolvimento)