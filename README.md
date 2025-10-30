## Pokémon TCG Explorer – Minhas cartas favoritas

Projeto em Next.js (App Router) com Tailwind para buscar cartas na API do Pokémon TCG, favoritar e manter sessão com cookie HttpOnly.

### Requisitos
- Node 18+
- Defina a variável de ambiente `AUTH_PASSWORD` (local e na Vercel).

### Rodando localmente
```bash
npm i
npm run dev
```

### Deploy
- Suba no GitHub e faça o deploy na Vercel.
- Configure `AUTH_PASSWORD` nas variáveis do projeto.

### Rotas
- `/login` – página de login (senha única)
- `/` – busca e listagem de cartas (máx. 15)
- `/card/[id]` – detalhes (extra)

### API interna
- `POST /api/auth` – valida senha e seta cookie `session`
- `POST /api/logout` – remove cookie

### Observações
- Favoritos ficam em `localStorage` e são limpos no logout.
- Estrutura usa `app/` conforme exigido.

### Link de produção
- Cole aqui o link público da Vercel após o deploy.

CP6 - Minhas cartas favoritas (Next.js App Router)

Como rodar localmente

1. Crie um arquivo `.env.local` na raiz com a senha de login:

```
AUTH_PASSWORD=coloque_sua_senha_aqui
```

2. Instale dependências e rode o projeto:

```
npm install
npm run dev
```

3. Acesse `http://localhost:3000/login` e entre usando a senha definida.

- Máximo de 15 cartas por busca (padrão e ao pesquisar)
- Favoritos salvos em `localStorage` e limpos no logout
- Rotas protegidas por `middleware`

Deploy (Vercel)

- Configure a variável de ambiente `AUTH_PASSWORD` no projeto da Vercel.
- Link público do deploy: adicione aqui após publicar.

Integrantes

- Kaiky de Oliveira Silva RM566067
- Erick Bernardes Bradaschia RM565733
- Gabriel Santos Claudino RM564054


