# API + worker image (same image, two start commands). Build on the target machine (arm64 on Oracle A1).
FROM node:22-bookworm-slim
WORKDIR /app
RUN corepack enable
COPY . .
RUN pnpm install --frozen-lockfile && pnpm turbo run build --filter=@shikhi/api...
WORKDIR /app/apps/api
CMD ["node", "dist/main.js"]
