FROM node:20 AS builder

RUN npm install -g pnpm@10

WORKDIR /app

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./

COPY lib/api-client-react/package.json ./lib/api-client-react/package.json
COPY lib/api-spec/package.json ./lib/api-spec/package.json
COPY lib/api-zod/package.json ./lib/api-zod/package.json
COPY artifacts/discord-profile/package.json ./artifacts/discord-profile/package.json

RUN pnpm install --frozen-lockfile

COPY lib ./lib
COPY artifacts/discord-profile ./artifacts/discord-profile
COPY tsconfig.base.json ./

ENV PORT=3000
ENV BASE_PATH=/
ENV NODE_ENV=production

RUN pnpm --filter @workspace/discord-profile run build

FROM nginx:alpine AS runner

COPY --from=builder /app/artifacts/discord-profile/dist/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/templates/default.conf.template

EXPOSE 3000

CMD ["nginx", "-g", "daemon off;"]
