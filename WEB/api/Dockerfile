FROM node:20-alpine

WORKDIR /app

# Copy package files and install production deps only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy server code
COPY server.js ./

EXPOSE 5000

CMD ["node", "server.js"]
