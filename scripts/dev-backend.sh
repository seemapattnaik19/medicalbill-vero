#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export DATABASE_URL="${DATABASE_URL:-postgresql://appuser:appsecret@localhost:5432/billsdb}"
COMPOSE_FILE="$ROOT_DIR/scripts/docker-compose.yml"

echo "Starting local Postgres (docker compose)..."
docker compose -f "$COMPOSE_FILE" up -d

echo "Applying database migrations..."
(
	cd "$ROOT_DIR"
	bash "$ROOT_DIR/scripts/migrate.sh"
)

echo "Launching Fastify dev server..."
cd "$ROOT_DIR/server"
npm run dev
