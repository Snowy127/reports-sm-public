# Etapa de build
FROM node:20-slim AS builder

WORKDIR /usr/src/app

# Instalar dependencias del sistema necesarias para canvas
RUN apt-get update && apt-get install -y \
    python3 \
    g++ \
    make \
    libcairo2-dev \
    libpango1.0-dev \
    libjpeg-dev \
    libgif-dev \
    librsvg2-dev \
    && rm -rf /var/lib/apt/lists/*

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias (solo node_modules, no copiar desde host)
RUN npm ci

# Copiar el resto del código
COPY . .

# Compilar el proyecto (si usas NestJS o TS)
RUN npm run build


# Etapa final
FROM node:20-slim AS runner

WORKDIR /usr/src/app

# Instalar runtime libs necesarias para canvas
RUN apt-get update && apt-get install -y \
    libcairo2 \
    libpango-1.0-0 \
    libjpeg62-turbo \
    libgif7 \
    librsvg2-2 \
    && rm -rf /var/lib/apt/lists/*

# Copiar solo dist y node_modules ya compilados
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY package*.json ./

# Puerto (si aplica)
EXPOSE 3000

CMD ["npm", "run", "start:prod"]
