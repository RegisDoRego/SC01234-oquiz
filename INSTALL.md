# Oquiz - Installation et lancement

## Environnement local

Pré-requis :

- `Node.js` (22+)
- `Postgres` (17+) (ou Docker)

### Installation

```bash
# Installer les dépendances
npm install --prefix src/api
npm install --prefix src/client

# Copier et ajuster les variables d'environnement pour l'API
# (attention au port de la BDD si vous utilisez Docker)
cp ./src/api/.env.example ./src/api/.env
code ./src/api/.env

# Copier et ajuster les variables d'environnement pour le client
cp ./src/client/.env.example ./src/client/.env
code ./src/client/.env
```

### Base de données

#### Méthode 1 : Postgres installé en local

```bash
# Se connecter à Postgres
sudo -i -u postgres psql

# Créer un utilisateur
CREATE ROLE oquiz WITH LOGIN CREATEDB PASSWORD 'oquiz';

# Créer une base de données
CREATE DATABASE oquiz WITH OWNER oquiz;

# Quitter psql
exit
```

#### Méthode 2 : Postgres dans un conteneur Docker

```bash
# Créer un conteneur Postgres:17 sur le port 5433
docker run \
--name oquiz-postgres \
-e POSTGRES_USER=oquiz \
-e POSTGRES_PASSWORD=oquiz \
-e POSTGRES_DB=oquiz \
-p 5433:5432 \
-d \
postgres:17
```

#### Lancer les migrations

```bash
# Générer le client prisma si ce n'est pas déjà fait
npm run db:generate --prefix src/api

# Appliquer les migrations
npm run db:migrate:reset --prefix src/api

# (Si désiré) Échantillonage de la base de données
npm run db:seed --prefix src/api

# (Si besoin) Générer des migrations lors d'un changement de schéma Prisma
npm run db:migrate:dev --prefix src/api
```

### Lancer les serveurs de développement

```bash
# Démarrer le serveur API (Node - Express)
npm run dev --prefix src/api

# Démarrer le serveur Svelte (Vite)
npm run dev --prefix src/client
```

### Avec Docker

```bash
# Démarrer l'infrastructure de prod
# Dans src :
docker compose --env-file .env.docker -f docker-compose.yml up -d --build

# Arrêter l'infrastructure de prod
# Dans src :
docker compose --env-file .env.docker -f docker-compose.yml down

# Démarrer l'infrastructure de dev
# Dans src :
docker compose --env-file .env.docker -f docker-compose.yml -f docker-compose-dev.yml up -d --build

# Dans src :
docker compose --env-file .env.docker -f docker-compose.yml -f docker-compose-dev.yml down

```