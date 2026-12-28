# syntax=docker/dockerfile:1
FROM node:alpine
WORKDIR /repo

# Recent Node images no longer ship corepack, so install pnpm via npm.
# Keep this version in sync with the "packageManager" field in package.json.
RUN npm install -g pnpm@12.21.0

# Copy manifests first so the dependency layer is cached until they change
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages/ui/package.json packages/ui/package.json
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

COPY . .
# Builds packages/ui first (turbo "^build"), then apps/web
RUN pnpm exec turbo build --filter=web

ENV NODE_ENV=production
EXPOSE 4173
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO /dev/null http://127.0.0.1:4173/ || exit 1

# Serve the built app (apps/web/dist) with Vite's preview server
CMD ["pnpm", "--filter", "web", "exec", "vite", "preview"]
