FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./
RUN npm install --package-lock-only --omit=dev --ignore-scripts && npm ci --omit=dev

COPY . .
EXPOSE 3000
CMD ["npm", "start"]
