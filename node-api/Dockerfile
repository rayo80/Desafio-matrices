FROM node:18-alpine

WORKDIR /app

# Copiamos solo los archivos de manifiesto primero (caché de dependencias)
COPY package*.json ./
RUN npm install --production

# Copiamos el resto del código
COPY . .

# Exponemos el puerto
EXPOSE 3002

# Iniciar la aplicación
CMD ["node", "index.js"]
