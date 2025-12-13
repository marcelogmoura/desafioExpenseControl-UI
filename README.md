# 💻 Expense Control - Web UI

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![Material UI](https://img.shields.io/badge/MUI-%230081CB.svg?style=flat&logo=mui&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)

---

Interface web moderna e responsiva para o sistema **Expense Control**. Desenvolvida com **React** e **Material UI**, esta aplicação consome a API .NET para gerenciar o fluxo financeiro, oferecendo uma experiência de usuário fluida e intuitiva.

## ✨ O BackEnd (C#) do projeto se encontra no link:

[https://github.com/marcelogmoura/desafioExpenseControl-API](https://github.com/marcelogmoura/desafioExpenseControl-API)

## 🚀 Tecnologias Utilizadas

- **React 18**: Biblioteca JavaScript para construção de interfaces.
- **Vite**: Build tool de próxima geração (muito mais rápido que o Create React App).
- **TypeScript**: Superset do JavaScript para tipagem estática e segurança no código.
- **Material UI (MUI)**: Biblioteca de componentes de design (V5/V6).
- **Axios**: Cliente HTTP para comunicação com o Back-end.
- **React Router DOM**: Gerenciamento de rotas e navegação (SPA).
- **React Hook Form**: Gerenciamento de formulários performático e validações.

---

## ⚙️ Funcionalidades do Front-end

- **📱 Design Responsivo:** Layout adaptável para desktop e dispositivos móveis usando Grid System do MUI.
- **🔔 Feedback Visual:** Alertas (Snackbars) para sucessos e erros (ex: validação de menor de idade).
- **📊 Tabelas de Dados:** Listagem limpa de Pessoas, Categorias e Transações com opções de exclusão.
- **🛡️ Tratamento de Erros:** Exibição amigável de mensagens de erro vindas da API (Regras de Negócio).
- **⚡ Navegação SPA:** Transição entre telas sem recarregamento da página.

---

## 🔧 Como Rodar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (Versão 18 ou superior recomendada).
- O **Back-end (.NET API)** deve estar rodando na porta `5019` para que as requisições funcionem.

### Passo a Passo

1. **Acesse a pasta do projeto:**
   ```bash
   cd desafioexpensecontrol-ui 
   ```

2. **Instale as dependências::**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:** 
   ```bash
   npm run dev
   ```
3. **Acesse no navegador:** 
   ```bash
   O projeto estará rodando em: http://localhost:5173
   ```

📂 Estrutura de Pastas
A organização do código segue as boas práticas do React:

src/
├── components/      # Componentes visuais
│   ├── pages/       # Telas completas (Home, Transacoes, Pessoas)
│   └── shared/      # Componentes reutilizáveis (Navbar, Layout)
├── services/        # Configuração do Axios e chamadas à API
├── types/           # Interfaces TypeScript (DTOs)
├── App.tsx          # Componente Raiz
├── main.tsx         # Ponto de entrada (Vite)
└── routes.tsx       # Configuração de Rotas

📸 Preview

Home

![Home](https://i.postimg.cc/mkncLr8N/10-home.jpg)


👨‍💻 **Autor:** Marcelo Moura 

📧 **Email:** [mgmoura@gmail.com](mailto:mgmoura@gmail.com)   
📧 **Email:** [admin@allriders.com.br](mailto:admin@allriders.com.br)   
🐱 **GitHub:** [github.com/marcelogmoura](https://github.com/marcelogmoura)   
🔗 **LinkedIn:** [linkedin.com/in/marcelogmoura](https://www.linkedin.com/in/marcelogmoura/)   
