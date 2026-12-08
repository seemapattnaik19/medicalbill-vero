# Medical Bill Management Dashboard

An open-source app to bring paper medical bills into one place: upload bills, track amounts and due dates, and see what's pending, overdue, scheduled, or paid.

**Status:** Work in progress. Bill upload, storage, and the dashboard work today. AI bill reading (Azure AI Document Intelligence) and the AI assistant are in progress.

## Features
- Drag-and-drop upload of paper bills (PDF, JPG, PNG, up to 10 MB each)
- Recent uploads list
- Bill summary and bill list with status: Pending, Overdue, Scheduled, Paid
- AI assistant panel (total due, next due date, overdue bills, suggested payment plan) – in progress

## Tech stack
- **Frontend:** Next.js, React, TypeScript
- **API:** Fastify (Node.js, TypeScript)
- **Database:** PostgreSQL
- **Planned:** Azure AI Document Intelligence (Form Recognizer), Azure Blob Storage

## Quick start
Works in GitHub Codespaces or any machine with Node.js and Docker.

1. Start the database and API:
   ```bash
   cd server
   npm install
   npm run dev:local   # starts Postgres, runs migrations, starts the API
   ```
2. In a second terminal, start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open **http://localhost:3000** for the app (the API runs on port 3001).

### Settings
- `DATABASE_URL` – Postgres connection string (local default: `postgresql://appuser:appsecret@localhost:5432/billsdb`)
- `UPLOAD_DIR` – where uploaded files are saved (default: `server/uploads`)

## Privacy
Bills contain health and financial information. Attachments are kept private and bill contents are never logged. Please use made-up sample data when testing.

## License
MIT
