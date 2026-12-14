FROM node:24-trixie-slim

COPY package.json /app/
COPY package-lock.json /app/
COPY ./docker-server /app/

# cd /app (inside the container)
WORKDIR /app  

RUN npm ci

# should be the last command, that statrs the process
CMD ["npm", "start"]
