FROM node:20

ENV NODE_OPTIONS="--max-old-space-size=2048"

RUN npm install -g pnpm

WORKDIR /app

COPY package*.json pnpm-lock.yaml ./

RUN pnpm config set ignore-scripts true

RUN pnpm install --frozen-lockfile --prefer-offline --strict-peer-dependencies=false

RUN pnpm add -D cross-env

COPY . .

CMD ["sh", "-c", "pnpm start"]