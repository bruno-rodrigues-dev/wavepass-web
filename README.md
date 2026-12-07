# WavePass Web

Frontend do WavePass, uma plataforma para descobrir eventos, consultar detalhes e gerenciar eventos e parceiros.

## Funcionalidades

- Cadastro e login de usuários.
- Listagem de eventos com filtro por categoria.
- Consulta de detalhes, locais e horários dos eventos.
- Área do promotor para cadastrar e visualizar seus eventos.
- Área WaveTeam para cadastrar parceiros e gerenciar membros.
- Chatbot integrado à API.

## Tecnologias

React, JavaScript, Vite, React Router e CSS.

## Como executar

É necessário ter Node.js e npm instalados, além da API do WavePass em execução para utilizar as funcionalidades integradas.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie ou atualize o arquivo `.env` na raiz do projeto com o endereço da API:

   ```env
   VITE_API_URL=http://localhost:8080
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse o endereço exibido no terminal.

## Comandos

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run build` | Gera a versão de produção na pasta `dist`. |
| `npm run preview` | Serve a versão de produção localmente após o build. |
| `npm run lint` | Verifica o código com ESLint. |

## Estrutura

```text
src/
├── assets/       # Imagens e recursos visuais
├── components/   # Componentes reutilizáveis
├── contexts/     # Contexto de autenticação
├── data/         # Dados e configurações da interface
├── hooks/        # Hooks personalizados
├── pages/        # Páginas da aplicação
├── routes/       # Configuração das rotas
├── services/     # Comunicação com a API
└── utils/        # Funções auxiliares
```
