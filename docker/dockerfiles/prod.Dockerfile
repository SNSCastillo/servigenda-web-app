# Etapa 1: Dependencias
FROM node:24-bookworm-slim AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

RUN corepack enable pnpm

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts \
    && pnpm rebuild @parcel/watcher @swc/core esbuild
# Etapa 2: Build
FROM node:24-bookworm-slim AS builder
WORKDIR /app

RUN corepack enable pnpm

# ARGs recibidos desde CI/CD (ej. GitHub Actions)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_WEBSOCKET_URL
ARG NEXT_PUBLIC_ENV
ARG COMMIT_HASH

# Convertir ARGs a ENVs para que estén disponibles durante el build
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_WEBSOCKET_URL=$NEXT_PUBLIC_WEBSOCKET_URL
ENV NEXT_PUBLIC_ENV=$NEXT_PUBLIC_ENV
ENV NEXT_PUBLIC_COMMIT_HASH=$COMMIT_HASH
ENV NEXT_TELEMETRY_DISABLED=1

# Copia dependencias instaladas en la etapa anterior
COPY --from=deps /app/node_modules ./node_modules
COPY package.json pnpm-lock.yaml ./

# Copia código fuente
COPY . .

RUN NODE_OPTIONS="--max-old-space-size=4096" pnpm build

# Etapa 3: Runtime (aprovecha output: "standalone" de next.config.ts)
FROM node:24-bookworm-slim AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

ARG COMMIT_HASH
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV NEXT_PUBLIC_COMMIT_HASH=$COMMIT_HASH
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# El output standalone ya incluye el servidor y sus dependencias
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE 3000

# next.config.ts tiene output: "standalone", el entry point es server.js
CMD ["node", "server.js"]
