
# Desafio Técnico – Estágio em Desenvolvimento Web (React)

## 💻 Sobre o Projeto
Esta é uma aplicação simples para **cadastro e listagem de cidadãos**, desenvolvida em **React + Vite**, utilizando **React Hook Form** para controle e validação de formulários, e **React Query** para gerenciamento de dados e integração com a API.  

O objetivo é demonstrar habilidades em:  
- Componentização e organização de código;  
- Validação de formulários;  
- Consumo de API RESTful;  
- Atualização automática da listagem após operações de CRUD.

---

## ⚙️ Tecnologias Utilizadas
- **React** + **Vite**  
- **React Hook Form** + **Zod** (validação de formulário)  
- **React Query** (consumo de API e cache)  
- **Axios** (requisições HTTP)  
- **React Router DOM** (navegação entre páginas)  
- **Tailwind CSS** (estilização rápida e responsiva)  
- **json-server** (API fake para testes)  

---

## 🚀 Funcionalidades
1. **Home**  
   - Tela inicial com botões para cadastrar um novo cidadão ou ver a lista de cidadãos.  

2. **Cadastro de Cidadão**  
   - Formulário com campos:
     - Nome completo (obrigatório, mínimo 3 caracteres)  
     - E-mail (obrigatório, formato válido)  
     - Data de nascimento (obrigatório, não pode ser futura)  
     - Telefone (opcional)  
   - Validação usando **React Hook Form + Zod**.  
   - Ao enviar, os dados são salvos via API e a listagem é atualizada automaticamente.

3. **Listagem de Cidadãos**  
   - Exibe todos os cidadãos cadastrados.  
   - Navegação rápida para Home ou cadastro de novo cidadão.  

---

## 📂 Estrutura do Projeto

```
src/
├─ api/
│  └─ citizensApi.ts       // Funções para consumir a API (GET, POST)
├─ pages/
│  ├─ Home.tsx             // Página inicial
│  ├─ CitizenForm.tsx      // Tela de cadastro
│  └─ CitizenList.tsx      // Tela de listagem
├─ routers/
│  └─ router.tsx           // Rotas da aplicação
├─ services/
│  ├─ api.ts               // Instância do Axios
│  └─ queryClient.ts       // QueryClient do React Query
├─ types/
│  └─ citizen.ts           // Tipagem dos cidadãos
├─ validation/
│  └─ citizenSchema.ts     // Schema Zod para validação do formulário
├─ App.tsx                 // Componente raiz
└─ main.tsx                // Renderização da aplicação
```

---

## 🛠️ Configuração e Execução

1. **Instalar dependências**
```bash
npm install
```

2. **Instalar json-server globalmente** (se ainda não tiver)
```bash
npm install -g json-server
```

3. **Rodar a API fake**
```bash
json-server --watch db.json --port 3000
```

4. **Rodar a aplicação**
```bash
npm run dev
```

5. **Acessar**
- A aplicação estará disponível em: `http://localhost:5173`  

## 📝 Considerações Técnicas  
- **Formulários:** Validação robusta com **React Hook Form + Zod**, mensagens de erro exibidas diretamente no campo.  
- **React Query:** Queries e mutations gerenciam os dados da API, com **cache invalidation** automática após criar cidadão.  
- **Estilização:** Utilizado **TailwindCSS** para interfaces limpas, responsivas e modernas.  
- **Navegação:** **React Router DOM** para navegar entre páginas sem recarregar a aplicação.