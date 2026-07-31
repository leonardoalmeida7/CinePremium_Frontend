# CinePlatform Frontend

Interface SPA da plataforma de filmes e séries estilo Netflix.

## Visão geral

Este frontend React + Vite consome a API do backend para exibir o catálogo, buscar filmes, ver detalhes e gerenciar uma lista de favoritos. O layout inclui navegação, busca e conteúdo protegido para a lista do usuário.

![Imagem Desktop](assets/screenshots/cine-premium-frontend.vercel.app_%20(1).png)
![Imagem Mobile](assets/screenshots/cine-premium-frontend.vercel.app_%20(2).png)

## Tecnologias
- React
- Vite
- React Router DOM
- Tailwind CSS

## Instalação

```bash
cd frontend
npm install
```

## Como rodar

### Modo de desenvolvimento

```bash
npm run dev
```

### Build de produção

```bash
npm run build
```

### Preview da build

```bash
npm run preview
```

## Configuração da API

O frontend usa o arquivo `src/services/api.js` para montar a base URL da API.

- Em desenvolvimento, o padrão é `http://localhost:4000/api` via proxy do Vite.
- Em produção, use `VITE_API_URL` para apontar para a URL do backend.

Exemplo em `.env`:

```env
VITE_API_URL=http://localhost:4000
```

## Funcionalidades principais

- Login e registro de usuário
- Busca de filmes e séries
- Visualização de detalhes de título
- Adição e remoção de favoritos
- Página protegida para a lista do usuário

## Rotas da aplicação
- `/` - Página inicial
- `/busca` - Busca de títulos
- `/titulo/:id` - Detalhes do título
- `/minha-lista` - Lista de favoritos (protegido)

## Estrutura do projeto

- `src/App.jsx` - Componente raiz e definição de rotas
- `src/main.jsx` - Entrada do React
- `src/context/AuthContext.jsx` - Contexto de autenticação global
- `src/services/api.js` - Cliente HTTP centralizado
- `src/components/` - Componentes reutilizáveis
- `src/pages/` - Páginas da aplicação

## Observações

- O token JWT é guardado no `localStorage` e enviado automaticamente nas requisições autenticadas.
- O Vite deve estar configurado para proxy em desenvolvimento, caso o backend rode em outra porta.
- Adicione imagens de tela no topo ou nas seções de funcionalidades para deixar o README mais visual.

---

Pronto para usar com o backend e receber imagens da interface em seguida.