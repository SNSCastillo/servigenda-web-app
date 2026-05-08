
# Definimos la imagen base para construir el proyecto next.js (Node.js 20 requerido por Next.js 16)
FROM node:24-alpine

# Establecemos el directorio de trabajo dentro del contenedor (todos los comandos posteriores se ejecutarán desde este directorio)
WORKDIR /app

# Copiamos los archivos de dependencias al contenedor
COPY package.json pnpm-lock.yaml ./
# Copiamos el resto de los archivos del proyecto al contenedor
COPY . .

# Instalamos pnpm globalmente
RUN npm install -g pnpm
# Instalamos solo dependencias de producción (no husky, no dev tools)
RUN pnpm install --prod --ignore-scripts=false

# Establecemos las variables de entorno necesarias para la aplicación
ENV NODE_ENV=production
ENV PORT=3000

RUN pnpm build
# Exponemos el puerto 3000 para que pueda ser accesible desde fuera del contenedor
EXPOSE 3000

# Comando para iniciar la aplicación en modo producción (ejecuta el script "start" de package.json)
CMD ["pnpm", "run","start"]
