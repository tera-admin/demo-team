# Imagen base: Node.js versión LTS liviana (Alpine = imagen mínima)
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero solo los archivos de dependencias
# (esto aprovecha el cache de Docker: si no cambia package.json, no reinstala)
COPY package*.json ./

# Instalamos las dependencias de producción
RUN npm install --omit=dev

# Copiamos el resto del proyecto
COPY . .

# Puerto que expone la aplicación
EXPOSE 3000

# Comando para iniciar el servidor
CMD ["node", "server.js"]
