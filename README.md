# EnterpriseFlow ERP

EnterpriseFlow is a modular ERP workspace for business operations, inventory, finance, people, manufacturing, logistics, analytics, workflows, audit, and AI assistance.

## Run the frontend

```powershell
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Enable the AI Assistant

The app works without an API key using a local, data-aware fallback. To connect OpenAI securely:

1. Copy `.env.example` to `.env`.
2. Set `OPENAI_API_KEY` in `.env`. Keep it server-side; do not rename it to `VITE_OPENAI_API_KEY`.
3. Start both services:

```powershell
npm run dev:all
```

The AI Assistant is available from the System section. The API server listens on `http://localhost:8787` and forwards requests to the OpenAI Responses API using `OPENAI_MODEL`.

## Checks

```powershell
npm run lint
npm run build
```

Business records and profile details entered in the prototype are stored in the browser's local storage. A production deployment should replace that storage with authenticated PostgreSQL APIs and tenant-level access controls.
