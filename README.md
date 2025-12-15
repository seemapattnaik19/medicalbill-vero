
# Bills Assistant – Starter (Option A)

A starter project for a bills management app (Next.js + Node.js + PostgreSQL + Azure Form Recognizer + Azure Blob Storage) designed for GitHub Codespaces.

## Quick Start (Codespaces)
1. **Upload this repo** to GitHub and click **Code → Create codespace on main**.
2. Open a terminal in Codespaces and run:

   ```bash
   export DATABASE_URL="postgresql://appuser:appsecret@localhost:5432/billsdb"
   docker compose -f scripts/docker-compose.yml up -d
   bash scripts/migrate.sh
   ```

3. Start the API:

   ```bash
   cd server
   npm install
   npm run dev
   ```

4. Start the frontend:

   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

5. Open the **Ports** tab and click port **3000** for the UI (Next.js) and **3001** for the API (Fastify).

## Environment Variables
Copy `.env.example` to `.env` and fill values when you connect Azure services.

## Structure
```
.devcontainer/           Codespaces environment
scripts/                 Postgres docker-compose & migration
server/                  Fastify API (TypeScript)
frontend/                Next.js (TypeScript)
.github/workflows/ci.yml CI pipeline (build/test)
SECURITY.md              Org policy links & checklist
```

## Notes
- Upload API is a stub; wire up Azure Blob + Form Recognizer with keys from Key Vault.
- Replace temporary JWT auth with Microsoft Entra ID for production.
- Keep attachments private; never log bill contents.

## License
MIT
