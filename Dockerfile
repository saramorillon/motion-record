FROM node:22-alpine

RUN npm i -g pnpm
RUN apk update && apk add ffmpeg

WORKDIR /app

RUN mkdir /app/out

COPY pnpm-lock.yaml pnpm-lock.yaml
COPY package.json package.json

RUN pnpm install --production

COPY src src

CMD ["node", "src/index.js"]