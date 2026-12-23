FROM node:24-alpine
WORKDIR /app
COPY package.json ./
COPY src/cli.js src/review.js ./src/
USER node
ENTRYPOINT ["node","--permission","--allow-fs-read=/app/src","/app/src/cli.js"]
