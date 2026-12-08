# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat openssl
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV pnpm_config_node_linker=hoisted
RUN corepack enable && corepack prepare pnpm@11.10.0 --activate
WORKDIR /app

# 1. Install dependencies (hoisted linker avoids broken symlinks in Next.js standalone)
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# 2. Isolated Prisma CLI for production schema sync / migrations
FROM node:22-alpine AS prisma-cli
RUN apk add --no-cache libc6-compat openssl
WORKDIR /prisma-cli
RUN npm init -y && npm install --omit=dev prisma@7.9.1 dotenv@17.4.2

# 3. Build Next.js standalone bundle
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" pnpm exec prisma generate
RUN pnpm build

# 4. Minimal production runtime image
FROM node:22-alpine AS runner
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Prisma CLI + schema for automatic migrate/db push on deploy
COPY --from=prisma-cli --chown=nextjs:nodejs /prisma-cli ./prisma-cli
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma-cli/prisma
COPY --from=builder --chown=nextjs:nodejs /app/prisma.config.ts ./prisma-cli/prisma.config.ts
COPY --chown=nextjs:nodejs scripts/db-sync.sh ./scripts/db-sync.sh
RUN sed -i 's/\r$//' ./scripts/db-sync.sh && chmod +x ./scripts/db-sync.sh

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/api/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
