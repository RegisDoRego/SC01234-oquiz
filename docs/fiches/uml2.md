## PARTIE 1 — Introduction à l'UML

### 1. Qu'est-ce que l'UML ?

**UML** signifie _Unified Modeling Language_ (« langage de modélisation unifié »).

C'est un **langage graphique normalisé** qui sert à **représenter, concevoir et documenter** un système informatique à l'aide de schémas (les _diagrammes_).

Points essentiels à retenir :

- UML est un **langage**, pas une méthode. Il dit _comment dessiner_, pas _comment conduire un projet_.
- UML est **indépendant** du langage de programmation (Java, Python, C++…) et du domaine d'application.
- Il repose sur l'approche **orientée objet** (classes, objets, héritage…).
- C'est un **standard international** maintenu par l'OMG (_Object Management Group_).

> Image mentale : UML est aux développeurs ce que le plan d'architecte est au maçon. On modélise avant de construire.

### 2. Origine et histoire

UML est né dans les années 1990 de la fusion de trois méthodes orientées objet portées par les « trois amigos » :

- **Grady Booch** (méthode Booch)
- **James Rumbaugh** (méthode OMT)
- **Ivar Jacobson** (méthode OOSE, à l'origine des cas d'utilisation)

La version 1.0 sort en 1997. La version actuelle est la branche **UML 2.x**.

### 3. À quoi sert l'UML ?

- **Communiquer** : offrir un langage commun entre analystes, développeurs, clients.
- **Concevoir** : structurer une application avant de coder.
- **Documenter** : garder une trace claire de l'architecture du logiciel.
- **Réduire les ambiguïtés** : un schéma vaut souvent mieux qu'un long texte.

### 4. Les différents types de diagrammes

UML 2 propose **14 diagrammes**, répartis en deux grandes familles :

#### a) Diagrammes structurels (vue statique)

Ils décrivent _ce qui compose_ le système (sa structure).

| Diagramme                            | Décrit…                                        |
| ------------------------------------ | ---------------------------------------------- |
| Diagramme de **classes**             | les classes, attributs, méthodes et relations  |
| Diagramme d'**objets**               | des instances concrètes à un instant donné     |
| Diagramme de **composants**          | les composants logiciels et leurs dépendances  |
| Diagramme de **déploiement**         | la répartition matérielle (serveurs, machines) |
| Diagramme de **paquetages**          | l'organisation en modules                      |
| Diagramme de **structure composite** | l'intérieur d'une classe                       |

#### b) Diagrammes comportementaux (vue dynamique)

Ils décrivent _comment se comporte_ le système (son fonctionnement).

| Diagramme                                                             | Décrit…                                        |
| --------------------------------------------------------------------- | ---------------------------------------------- |
| Diagramme de **cas d'utilisation**                                    | les fonctionnalités vues par l'utilisateur     |
| Diagramme de **séquence**                                             | les échanges de messages dans le temps         |
| Diagramme d'**activité**                                              | le déroulement d'un processus (≈ organigramme) |
| Diagramme d'**états-transitions**                                     | les états d'un objet et leurs changements      |
| Diagramme de **communication**                                        | les interactions entre objets                  |
| Diagrammes de **temps**, **vue d'ensemble**, **global d'interaction** | cas plus avancés                               |

> À retenir pour un cours d'introduction : on commence presque toujours par le **diagramme de cas d'utilisation**, car c'est le point de départ de l'analyse des besoins.

---

## PARTIE 2 — Le diagramme de cas d'utilisation

### 1. Définition et objectif

Le **diagramme de cas d'utilisation** (_use case diagram_) décrit le système **du point de vue de l'utilisateur**. Il répond à la question :

> « **Qui** utilise le système, et **que peut-il faire** avec ? »

C'est un outil d'**analyse des besoins fonctionnels** : il montre _ce que_ le système doit faire, sans dire _comment_ il le fait. Il sert souvent de **contrat** entre le client et l'équipe de développement.

### 2. Les éléments du diagramme

#### a) L'acteur

Un **acteur** est une entité **externe** qui interagit avec le système. Ce n'est pas forcément une personne : ce peut être un autre logiciel, un capteur, une horloge…

- Représenté par un **bonhomme « fil de fer »** (stick figure).
- On distingue :
  - **Acteur principal** : celui qui déclenche l'action et en tire un bénéfice (ex. : _Client_).
  - **Acteur secondaire** : sollicité par le système pour rendre le service (ex. : _Banque_, _Système de paiement_).

#### b) Le cas d'utilisation

Un **cas d'utilisation** représente une **fonctionnalité** offerte par le système, vue comme un service rendu à un acteur.

- Représenté par une **ellipse (ovale)**.
- Nommé par un **verbe à l'infinitif** + complément : _« Passer une commande »_, _« Consulter son solde »_.

#### c) Le système (la frontière)

Un **rectangle** englobe tous les cas d'utilisation : c'est la **frontière du système**. Les acteurs restent **à l'extérieur** ; les cas d'utilisation sont **à l'intérieur**.

#### d) Les relations

| Relation                    | Symbole                | Signification                                                          |
| --------------------------- | ---------------------- | ---------------------------------------------------------------------- |
| **Association**             | trait plein            | relie un acteur à un cas d'utilisation (« il participe à »)            |
| **Inclusion** `<<include>>` | flèche pointillée      | un cas en **utilise toujours** un autre (obligatoire)                  |
| **Extension** `<<extend>>`  | flèche pointillée      | un cas en complète un autre **sous condition** (optionnel)             |
| **Généralisation**          | flèche à triangle vide | un acteur (ou un cas) est une **spécialisation** d'un autre (héritage) |

**Distinction clé à bien comprendre :**

- **`<<include>>`** = comportement **toujours** exécuté.
  Ex. : _« Passer une commande »_ inclut toujours _« S'authentifier »_.
- **`<<extend>>`** = comportement exécuté **seulement dans certains cas**.
  Ex. : _« Passer une commande »_ peut être étendu par _« Appliquer un code promo »_ (uniquement si le client en a un).

### 3. Exemple concret : un site de vente en ligne

```mermaid
graph LR
    Client((Client))
    Banque((Service de paiement))

    subgraph Système["Système — Boutique en ligne"]
        UC1(["Consulter le catalogue"])
        UC2(["Passer une commande"])
        UC3(["S'authentifier"])
        UC4(["Payer la commande"])
        UC5(["Appliquer un code promo"])
    end

    Client --- UC1
    Client --- UC2
    UC2 -.->|"&laquo;include&raquo;"| UC3
    UC2 -.->|"&laquo;include&raquo;"| UC4
    UC5 -.->|"&laquo;extend&raquo;"| UC2
    UC4 --- Banque
```

Lecture de l'exemple :

- Le **Client** peut _consulter le catalogue_ et _passer une commande_.
- _Passer une commande_ **inclut toujours** _s'authentifier_ et _payer la commande_ (`<<include>>`).
- _Payer la commande_ fait appel à un acteur secondaire : le **Service de paiement**.
- _Appliquer un code promo_ **étend** _passer une commande_, mais seulement si le client possède un code (`<<extend>>`).

> Si le schéma ci-dessus ne s'affiche pas dans ton lecteur, voici sa version en texte :
>
> ```
>  Client ─── (Consulter le catalogue)
>  Client ─── (Passer une commande)
>                    │ <<include>> → (S'authentifier)
>                    │ <<include>> → (Payer la commande) ─── Service de paiement
>      (Appliquer un code promo) ··<<extend>>··▶ (Passer une commande)
> ```

### 4. Méthode pour construire un diagramme de cas d'utilisation

1. **Identifier les acteurs** : qui interagit avec le système ?
2. **Identifier les cas d'utilisation** : que veut faire chaque acteur ?
3. **Relier** acteurs et cas par des associations.
4. **Tracer la frontière** du système (le rectangle).
5. **Ajouter les relations** `<<include>>`, `<<extend>>` et généralisations si nécessaire.

### 5. Bonnes pratiques et erreurs fréquentes

✅ **À faire**

- Nommer les cas avec un **verbe d'action** côté utilisateur.
- Rester au niveau **fonctionnel** (le « quoi »), pas technique (le « comment »).
- Garder le diagramme **lisible** : un cas = un objectif utilisateur.

❌ **À éviter**

- Confondre `<<include>>` (toujours) et `<<extend>>` (optionnel).
- Décrire des **étapes techniques** (« ouvrir une connexion SQL ») : ce n'est pas un cas d'utilisation.
- Placer un acteur **à l'intérieur** de la frontière du système.
- Multiplier les relations au point de rendre le schéma illisible.

---

## Résumé express (à mémoriser)

- **UML** = langage graphique standard de modélisation orientée objet ; **14 diagrammes** en 2 familles (structurels / comportementaux).
- **Diagramme de cas d'utilisation** = vue **utilisateur** des **fonctionnalités** du système.
- **4 éléments** : acteur (bonhomme), cas d'utilisation (ellipse), système (rectangle), relations.
- **Relations clés** : association, **`<<include>>`** (obligatoire), **`<<extend>>`** (optionnel), généralisation (héritage).
