# Challenge SC01E04 - Documentation & TypeScript

## Rappel : Git Flow

Penser à mettre à jour votre dépôt à l'aide du Git Flow, et à créer une branche dédiée pour réaliser le challenge.

## Objectif

Aujourd'hui, pas vraiment de challenge : on s'applique à **lancer l'API en local et à la documenter.**

## Lancement de l'API

Après avoir fait le Git Flow :

- installer les dépendances du projet (npm i)
- créer une BDD Postgres dédiée au projet (`oquiz/oquiz/oquiz`)
  - attention, il faudra le droit `CREATEDB` sur l'utilisateur pour Prisma (cf ./fiches/posgresql.md)
- créer un fichier `api/.env` pour gérer les variables d'environnement (en se basant sur le fichier .env.example)
- lancer les migrations (la commande est dans les script package.json)
- lancer l'échantillonnage (seeding) (la commande est dans les script package.json)
- lancer le serveur API (la commande est dans les script package.json)
- le tester (Chrome, RestClient, ThunderClient...)

## Documentation

Créer et compléter un fichier `INSTALL.md` pour documenter l'installation et le lancement du projet en local.

## Complément TypeScript

Quelques exercices TypeScript atomiques recommandés (en autonomie) pour pratiquer et anticiper la prochaine saison :

- [Intro au typage](https://github.com/O-clock-Kyoto/SC01-exercices-typescript) par O'Clock
- [TypeScript Exercices](https://typescript-exercises.github.io) (sous licence MIT, crédits to Marat Dulin)
- [Total Typescript](https://github.com/total-typescript/beginners-typescript-tutorial) (credits to Matt Pocock)
- [Aperçu complet de la syntaxe TypeScript](https://learnxinyminutes.com/typescript/) (learn X in Y)
