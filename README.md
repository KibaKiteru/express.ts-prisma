# Express.ts

Point de départ pour les projets backend utilisant Express, TypeScript, Prisma et Postgres.

## Prérequis

- Node.js `24.14` ou une version compatible
- npm `11.11` ou une version compatible
- Une base de données

## Installation

Clonez le dépôt, puis installez les dépendances :

```bash
git clone <url-du-depot>
cd express.ts
npm install
```

## Configuration

Copiez le fichier `.env.example` vers `.env`, puis renseignez les paramètres
de connexion PostgreSQL et les autres variables :

```bash
cp .env.example .env
```

Le fichier `.env` contient des informations sensibles et ne doit pas être
commité dans le dépôt.

## Prisma et PostgreSQL

Le schéma Prisma se trouve dans `prisma/schema.prisma`. Le modèle `User` est un
exemple de départ. Le client Prisma utilise PostgreSQL via `DATABASE_URL`.
Après avoir configuré `.env`, générez le client et créez/appliquez la migration
initiale sur votre base :

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

La commande de migration modifie le schéma de la base configurée. Pour
consulter les données dans Prisma Studio :

```bash
npm run prisma:studio
```

Le client partagé est exporté depuis `src/lib/prisma.ts`. Importez-le dans les
services qui effectuent des requêtes Prisma.

## Développement

Lancez le serveur en mode développement :

```bash
npm run dev
```

Nodemon surveille le dossier `src` et redémarre automatiquement l'application
après chaque modification. L'API est accessible à l'adresse suivante :

```text
http://localhost:<APP_PORT>
```

## Production

Avant de démarrer l'application en production, installez les dépendances et
compilez le code TypeScript :

```bash
npm install
npm run build
npm start
```

La commande `npm run build` génère le JavaScript compilé dans le dossier
`dist`. La commande `npm start` démarre ensuite `dist/server.js`.

En production, configurez les variables d'environnement sur le serveur et
utilisez un gestionnaire de processus ou le service de votre hébergeur pour
maintenir l'application active.

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur avec rechargement automatique |
| `npm run build` | Compile le code TypeScript dans `dist` |
| `npm start` | Démarre la version compilée |
| `npm run prisma:generate` | Génère le client Prisma |
| `npm run prisma:migrate -- --name init` | Crée et applique une migration de développement |
| `npm run prisma:studio` | Ouvre l’interface Prisma Studio |
