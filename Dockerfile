# Two images from one install. Build on the target machine (or CI) for its CPU architecture.
#   docker build --target api .   → API + worker (same image, two start commands)
#   docker build --target web .   → Next.js web
FROM node:22-bookworm-slim AS base
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile

FROM base AS web
# Inlined into the browser bundle at build time. Relative: web and API share one domain behind Caddy.
ARG NEXT_PUBLIC_API_URL=/api/v1
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL NEXT_TELEMETRY_DISABLED=1
# No API during the build: public pages prerender empty and refill at runtime (buildFallback in lib/api/public.ts).
RUN pnpm turbo run build --filter=@shikhi/web...
WORKDIR /app/apps/web
ENV NODE_ENV=production PORT=3000
CMD ["node_modules/.bin/next", "start"]

# Last stage = default target, so a plain `docker build .` still gives the API image.
FROM base AS api
RUN pnpm turbo run build --filter=@shikhi/api...
WORKDIR /app/apps/api
CMD ["node", "dist/main.js"]
