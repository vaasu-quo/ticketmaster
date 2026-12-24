FROM node:24-trixie-slim AS build

COPY package.json /app/
COPY package-lock.json /app/
COPY ./docker-server /app/docker-server

# cd /app (inside the container)
WORKDIR /app  

RUN npm ci
RUN npm run build

ARG PORT=5000

# RUN STAGE
FROM node:24-trixie-slim
ENV NODE_ENV=production

WORKDIR /app

COPY --from=build /app/docker-server/dist ./dist

EXPOSE 3000

# should be the last command, that starts the process
CMD ["node", "./dist/index"]
