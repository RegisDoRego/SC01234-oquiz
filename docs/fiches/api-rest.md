# Fiche de synthèse : les API REST

---

## 1. Qu'est-ce qu'une API REST ?

Une **API** (Application Programming Interface) est un contrat qui permet à deux logiciels de communiquer entre eux. Elle expose des fonctionnalités ou des données sans révéler le fonctionnement interne de l'application.

**REST** (REpresentational State Transfer) est un style d'architecture défini par Roy Fielding en 2000. Ce n'est ni un protocole ni une norme, mais un ensemble de contraintes qui s'appuient sur le protocole HTTP.

Une API qui respecte ces contraintes est dite "RESTful".

### Idée centrale

Une API REST manipule des **ressources** (un utilisateur, un produit, une commande...). Chaque ressource est identifiée par une **URL** et manipulée via les **méthodes HTTP**.

```
Ressource "utilisateurs"  ->  https://api.exemple.fr/users
Ressource "utilisateur 42"  ->  https://api.exemple.fr/users/42
```

---

## 2. Les 6 contraintes de l'architecture REST

| Contrainte                    | Description                                                                                                            |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Client-serveur                | Séparation nette entre l'interface (client) et le stockage (serveur).                                                  |
| Sans état (stateless)         | Chaque requête contient toutes les informations nécessaires. Le serveur ne mémorise pas le contexte entre deux appels. |
| Mise en cache                 | Les réponses indiquent si elles peuvent être mises en cache, pour améliorer les performances.                          |
| Interface uniforme            | Une manière cohérente et standardisée d'accéder aux ressources.                                                        |
| Système en couches            | Le client ignore s'il parle au serveur final ou à un intermédiaire (proxy, load balancer).                             |
| Code à la demande (optionnel) | Le serveur peut envoyer du code exécutable au client (rare en pratique).                                               |

La contrainte **stateless** est fondamentale : à retenir absolument pour l'examen.

---

## 3. Les méthodes HTTP et le CRUD

Les opérations classiques sur des données (CRUD) correspondent directement aux méthodes HTTP.

| Opération CRUD | Méthode HTTP | Rôle                                 | Idempotente ? |
| -------------- | ------------ | ------------------------------------ | ------------- |
| Create         | POST         | Créer une ressource                  | Non           |
| Read           | GET          | Lire une ou plusieurs ressources     | Oui           |
| Update         | PUT          | Remplacer entièrement une ressource  | Oui           |
| Update         | PATCH        | Modifier partiellement une ressource | Non (souvent) |
| Delete         | DELETE       | Supprimer une ressource              | Oui           |

**Idempotente** : appeler la requête plusieurs fois produit le même résultat que de l'appeler une seule fois. GET, PUT et DELETE le sont, POST ne l'est pas.

### Exemples

```http
GET    /articles          Récupérer tous les articles
GET    /articles/12       Récupérer l'article 12
POST   /articles          Créer un nouvel article
PUT    /articles/12       Remplacer l'article 12
PATCH  /articles/12       Modifier une partie de l'article 12
DELETE /articles/12       Supprimer l'article 12
```

---

## 4. Les codes de statut HTTP

Le serveur répond toujours avec un code de statut sur 3 chiffres. Le premier chiffre indique la catégorie.

| Plage | Catégorie      | Signification                              |
| ----- | -------------- | ------------------------------------------ |
| 1xx   | Information    | Requête reçue, traitement en cours         |
| 2xx   | Succès         | La requête a réussi                        |
| 3xx   | Redirection    | Action supplémentaire nécessaire           |
| 4xx   | Erreur client  | La requête est mal formée ou non autorisée |
| 5xx   | Erreur serveur | Le serveur a rencontré un problème         |

### Codes à connaître

| Code | Nom                   | Contexte typique                                      |
| ---- | --------------------- | ----------------------------------------------------- |
| 200  | OK                    | Requête GET, PUT, PATCH réussie                       |
| 201  | Created               | Ressource créée après un POST                         |
| 204  | No Content            | Succès sans contenu à renvoyer (souvent après DELETE) |
| 301  | Moved Permanently     | La ressource a changé d'URL                           |
| 400  | Bad Request           | Données envoyées invalides                            |
| 401  | Unauthorized          | Authentification manquante ou invalide                |
| 403  | Forbidden             | Authentifié mais sans les droits nécessaires          |
| 404  | Not Found             | Ressource introuvable                                 |
| 409  | Conflict              | Conflit (ex : email déjà utilisé)                     |
| 422  | Unprocessable Entity  | Données bien formées mais invalides métier            |
| 500  | Internal Server Error | Erreur non gérée côté serveur                         |

Distinction importante : **401** = "je ne sais pas qui tu es", **403** = "je sais qui tu es mais tu n'as pas le droit".

---

## 5. Anatomie d'une requête et d'une réponse

### Requête

```http
POST /users HTTP/1.1
Host: api.exemple.fr
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "nom": "Dupont",
  "email": "dupont@exemple.fr"
}
```

Une requête comprend :

- une **méthode** (POST)
- une **URL** (/users)
- des **headers** (métadonnées : type de contenu, authentification...)
- un **corps** (body), présent surtout pour POST, PUT et PATCH

### Réponse

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /users/57

{
  "id": 57,
  "nom": "Dupont",
  "email": "dupont@exemple.fr"
}
```

Une réponse comprend :

- un **code de statut** (201)
- des **headers**
- un **corps** contenant généralement la ressource au format JSON

---

## 6. Le format JSON

JSON (JavaScript Object Notation) est le format d'échange le plus répandu dans les API REST. Il est léger, lisible et supporté par tous les langages.

```json
{
  "id": 12,
  "titre": "Introduction aux API",
  "publie": true,
  "vues": 1540,
  "tags": ["rest", "http", "web"],
  "auteur": {
    "id": 3,
    "nom": "Martin"
  }
}
```

Types de données JSON : chaîne, nombre, booléen, null, tableau, objet.

> À noter : les clés doivent être entre guillemets droits, pas de virgule après le dernier élément, pas de commentaires.

---

## 7. Les headers courants

| Header        | Rôle                                           |
| ------------- | ---------------------------------------------- |
| Content-Type  | Format du corps envoyé (ex : application/json) |
| Accept        | Format attendu en réponse                      |
| Authorization | Jeton ou identifiants d'authentification       |
| Cache-Control | Directives de mise en cache                    |
| User-Agent    | Identité du client qui fait la requête         |

---

## 8. L'authentification et la sécurité

Comme REST est sans état, l'authentification doit accompagner chaque requête.

### Principales approches

- **API Key** : une clé secrète passée dans un header. Simple mais peu granulaire.
- **Bearer Token / JWT** : un jeton signé contenant des informations sur l'utilisateur, envoyé dans le header Authorization. Très courant.
- **OAuth 2.0** : protocole de délégation d'accès, utilisé pour se connecter via un tiers (Google, GitHub...).

### Le JWT en bref

Un JSON Web Token se compose de trois parties séparées par des points :

```
en-tete.charge-utile.signature
```

- en-tete : algorithme de signature
- charge utile (payload) : données (id utilisateur, expiration...)
- signature : garantit que le jeton n'a pas été falsifié

### Bonnes pratiques de sécurité

- Toujours utiliser **HTTPS** (chiffrement des échanges).
- Ne jamais exposer de secrets ou de mots de passe dans les URL.
- Valider et nettoyer toutes les données reçues.
- Limiter le nombre de requêtes (rate limiting).
- Configurer correctement le **CORS** pour contrôler quels domaines peuvent appeler l'API.

---

## 9. Bonnes pratiques de conception

### Nommage des ressources

- Utiliser des **noms au pluriel** : /users, /articles, /commandes.
- Employer des **noms**, pas des verbes : /users et non /getUsers.
- Refléter la hiérarchie : /users/42/commandes (les commandes de l'utilisateur 42).

### Filtrage, tri et pagination

Ces paramètres passent dans la **query string** (après le ?).

```http
GET /articles?statut=publie&tri=date&page=2&limite=20
```

### Versionnement

Faire évoluer l'API sans casser les clients existants :

```http
GET /v1/users
GET /v2/users
```

### Gestion des erreurs

Renvoyer un corps d'erreur clair et exploitable :

```json
{
  "erreur": "validation_failed",
  "message": "L'email est déjà utilisé",
  "champ": "email"
}
```

---

## 10. Outils utiles

| Outil               | Usage                                               |
| ------------------- | --------------------------------------------------- |
| Postman / Insomnia  | Tester les requêtes via une interface graphique     |
| curl                | Tester les requêtes en ligne de commande            |
| Swagger / OpenAPI   | Documenter et décrire une API de façon standardisée |
| DevTools navigateur | Observer les requêtes réseau réelles                |

### Exemples avec curl

```bash
# Lecture
curl https://api.exemple.fr/articles

# Création avec un corps JSON et un jeton
curl -X POST https://api.exemple.fr/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer MON_JETON" \
  -d '{"titre": "Nouvel article"}'
```

---

## 11. REST face aux alternatives

| Approche | Caractéristique principale                                                 |
| -------- | -------------------------------------------------------------------------- |
| REST     | Ressources et méthodes HTTP, le plus répandu                               |
| GraphQL  | Le client décrit précisément les données qu'il veut, une seule URL         |
| SOAP     | Ancien standard basé sur XML, très structuré, encore présent en entreprise |
| gRPC     | Communication binaire performante entre services (microservices)           |

---

## 12. Points clés à retenir

1. REST est un **style d'architecture** basé sur HTTP, pas un protocole.
2. On manipule des **ressources** identifiées par des URL.
3. Les **méthodes HTTP** (GET, POST, PUT, PATCH, DELETE) correspondent au CRUD.
4. Les **codes de statut** communiquent le résultat de la requête.
5. Une API REST est **sans état** : chaque requête est autonome.
6. Le format d'échange standard est le **JSON**.
7. La sécurité repose sur **HTTPS** et un mécanisme d'authentification (souvent JWT).
8. Une bonne API est **cohérente, documentée et versionnée**.

---

## Mini-glossaire

- **Endpoint** : point d'accès de l'API, correspond à une URL.
- **Payload** : corps de la requête ou de la réponse.
- **Idempotence** : propriété d'une opération dont la répétition ne change pas le résultat.
- **CORS** : mécanisme de sécurité contrôlant les appels entre domaines différents.
- **Rate limiting** : limitation du nombre de requêtes autorisées sur une période.
