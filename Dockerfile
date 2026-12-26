# Build the engine, then ship only what it needs at runtime.
#
# The build stage uses the same pnpm major version as CI (pnpm 8) and the
# same frozen lockfile, so the image is built from the tree CI validated.
FROM node:20-slim AS build
WORKDIR /app
RUN npm install -g pnpm@8
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY tsconfig.json tsup.config.ts ./
COPY src ./src
RUN pnpm build

FROM node:20-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
EXPOSE 4000
CMD ["node", "dist/index.mjs"]
