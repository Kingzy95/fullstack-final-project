# Choisir l'image de base Node.js
FROM node:14-alpine AS builder

# Définir le dossier de travail
WORKDIR /usr/src/app

# Copier les fichiers package.json et package-lock.json (si disponible)
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du code de l'application
COPY ./src ./src

# Construire l'application
RUN npm run build

# Démarre l'application
CMD [ "node", "dist/main.js" ]
