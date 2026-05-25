# ===== Stage 1: builder =====
FROM node:20-alpine AS builder

WORKDIR /app

# Install build dependencies for bcrypt etc.
RUN apk add --no-cache python3 make g++
RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY tsconfig*.json nest-cli.json ./
COPY src ./src

RUN pnpm run build && pnpm prune --prod


# ===== Stage 2: runtime =====
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

RUN apk add --no-cache tini && \
    addgroup -S nodeapp && \
    adduser -S nodeapp -G nodeapp

COPY --from=builder --chown=nodeapp:nodeapp /app/node_modules ./node_modules
COPY --from=builder --chown=nodeapp:nodeapp /app/dist ./dist
COPY --from=builder --chown=nodeapp:nodeapp /app/package.json ./

USER nodeapp

EXPOSE 3668

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/main.js"]
