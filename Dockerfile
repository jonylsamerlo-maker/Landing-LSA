# 1. Fase de construcción (Build)
FROM node:20-alpine AS build
WORKDIR /app

# Copiamos los archivos de configuración de paquetes
COPY package*.json ./

# Instalamos las dependencias necesarias
RUN npm install

# Copiamos todo el código del proyecto
COPY . .

# Compilamos la aplicación para producción
RUN npm run build

# 2. Fase de ejecución (Runtime) para una imagen liviana
FROM node:20-alpine AS runtime
WORKDIR /app

# Copiamos la compilación y las dependencias desde la fase anterior
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./
COPY --from=build /app/node_modules ./node_modules

# Exponemos el puerto por defecto de Astro
EXPOSE 4321

# Permitimos que el servidor acepte conexiones desde fuera del contenedor.
ENV HOST=0.0.0.0
ENV PORT=4321

# Comando para arrancar el servidor de producción
CMD ["node", "./dist/server/entry.mjs"]
