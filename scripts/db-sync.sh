#!/bin/sh
set -eu

cd /app/prisma-cli

if [ -d "./prisma/migrations" ] && [ "$(ls -A ./prisma/migrations 2>/dev/null)" ]; then
  echo "[db-sync] Applying Prisma migrations (prisma migrate deploy)..."
  ./node_modules/.bin/prisma migrate deploy
else
  echo "[db-sync] No migrations directory found; syncing schema (prisma db push)..."
  ./node_modules/.bin/prisma db push
fi

echo "[db-sync] Database schema is up to date."
