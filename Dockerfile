# Etapa 1: compilación / instalación de dependencias
FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY src ./src

# Etapa 2: imagen final ligera para producción
FROM node:20-alpine
WORKDIR /app

ENV NODE_ENV=production \
    APP_PORT=3000

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src ./src
COPY package.json ./

USER node
EXPOSE 3000

# ENTRYPOINT fija el ejecutable principal; CMD aporta los argumentos por defecto
ENTRYPOINT ["node"]
CMD ["src/index.js"]
