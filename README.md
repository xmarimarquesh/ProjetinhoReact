# Next.js + Tailwind ↔ Java Spring Boot (Frontend)

Frontend de exemplo em **Next.js (App Router) + TypeScript + Tailwind** que consome uma API REST Java (Spring Boot).

## Como usar

1. **Instale dependências**:
   ```bash
   npm install
   ```

2. Escolha **UMA** estratégia:

   **A) Chamada direta (browser → Java)**
   - Copie `.env.local.example` para `.env.local` e mantenha `NEXT_PUBLIC_API_BASE=http://localhost:8080`.
   - Garanta CORS liberado no Java.
   - Rode:
     ```bash
     npm run dev
     ```
   - Acesse `http://localhost:3000/items`.

   **B) BFF/Proxy no Next (Next → Java)**
   - Edite `.env.local` e comente `NEXT_PUBLIC_API_BASE`.
   - Defina `JAVA_API_BASE=http://localhost:8080` (e opcional `API_TOKEN`).
   - Rode:
     ```bash
     npm run dev
     ```
   - Acesse `http://localhost:3000/items`.
   - O Next fará proxy via `/app/api/[...path]/route.ts` (ex.: `/api/api/v1/items` → `http://localhost:8080/api/v1/items`).

3. Endpoints esperados no Java:
   ```
   GET    /api/v1/items?q=&page=0&size=10
   GET    /api/v1/items/{id}
   POST   /api/v1/items
   ```

## Estrutura
- `app/` – App Router (páginas, proxy API)
- `src/types.ts` – Tipos compartilhados (Page, Item)
- `src/lib/http-direct.ts` – Cliente fetch direto
- `src/lib/http-bff.ts` – Cliente fetch via BFF
- `app/api/[...path]/route.ts` – Proxy genérico para Java
- Tailwind já configurado

Pronto para testar com seu backend de Spring Boot.
