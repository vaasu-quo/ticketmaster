FROM node:24-trixie-slim

COPY package.json /app/
COPY package-lock.json /app/
COPY pnpm-lock.yaml /app/
COPY pnpm-workspace.yaml /app/
COPY ./docker-server /app/

# cd /app (inside the container)
WORKDIR /app  

RUN npm i
RUN npm build

EXPOSE 3000

# should be the last command, that starts the process
CMD ["node", "./docker-server/dist/index"]
