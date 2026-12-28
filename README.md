# APE 09: Dockerfile Multi-Stage y Docker Compose

## Requisitos
- Docker Engine y Docker Compose v2

## Ejecucion
1. Copiar variables de entorno: cp .env.example .env
2. Levantar los servicios: docker compose up -d --build
3. Verificar respuesta: curl http://localhost:3000
4. Detener servicios: docker compose down
