# Les User Stories

## 1. Qu'est-ce qu'une User Story ?

Une **User Story** (« récit utilisateur ») est une **description courte et simple d'un besoin**, formulée **du point de vue de l'utilisateur final**.

Elle exprime **ce que** veut l'utilisateur et **pourquoi**, sans entrer dans les détails techniques.

Points essentiels :

- C'est un outil de l'approche **Agile** (Scrum, XP…).
- Elle tient en **une ou deux phrases**, souvent écrite sur une fiche (carte).
- Ce n'est **pas un cahier des charges détaillé** : c'est une **promesse de conversation** entre l'équipe et le client.
- Elle est centrée sur la **valeur** apportée à l'utilisateur, pas sur la solution technique.

> Origine : les User Stories viennent de l'_Extreme Programming_ (XP), popularisées par Kent Beck, puis largement adoptées dans **Scrum**.

---

## 2. À quoi ça sert ?

| Objectif                           | Explication                                           |
| ---------------------------------- | ----------------------------------------------------- |
| **Capturer un besoin**             | exprimer une fonctionnalité simplement, sans jargon   |
| **Garder l'utilisateur au centre** | on parle de bénéfice, pas de technique                |
| **Favoriser le dialogue**          | la story lance une discussion, elle ne fige pas tout  |
| **Découper le travail**            | un gros besoin se divise en petites stories livrables |
| **Prioriser**                      | on classe les stories par valeur dans le _backlog_    |
| **Estimer**                        | chaque story peut être chiffrée (points, temps)       |

> Une User Story alimente le **Product Backlog** : la liste ordonnée de tout ce qui reste à réaliser dans un projet Agile.

---

## 3. La structure d'une User Story

### a) Le format classique

> **En tant que** [rôle / type d'utilisateur],
> **je veux** [action / fonctionnalité]
> **afin de** [bénéfice / objectif].

En anglais :

> _As a [role], I want [goal] so that [benefit]._

**Exemple :**

> En tant que **client**, je veux **réinitialiser mon mot de passe** afin de **récupérer l'accès à mon compte si je l'oublie**.

Chaque partie a un rôle :

- **En tant que…** → _qui_ ? (le rôle, pas « utilisateur » de façon vague)
- **Je veux…** → _quoi_ ? (le besoin fonctionnel)
- **Afin de…** → _pourquoi_ ? (la valeur, la justification)

> La partie **« afin de »** est la plus importante et la plus souvent oubliée : c'est elle qui donne du **sens** à la story.

### b) Les 3 C (le cœur d'une User Story)

| Les 3 C          | Signification                               |
| ---------------- | ------------------------------------------- |
| **Card** (carte) | la phrase courte qui résume le besoin       |
| **Conversation** | les échanges qui précisent le besoin        |
| **Confirmation** | les critères qui prouvent que c'est terminé |

### c) Les critères d'acceptation

Ce sont les **conditions à remplir** pour qu'on considère la story comme « terminée ». Ils transforment une story floue en quelque chose de **testable**.

Format fréquent (**Given / When / Then**, ou _Étant donné / Quand / Alors_) :

> **Étant donné** que je suis sur la page de connexion,
> **quand** je clique sur « Mot de passe oublié » et saisis mon e-mail,
> **alors** je reçois un lien de réinitialisation par e-mail.

---

## 4. Qu'est-ce qu'une BONNE User Story ? Le modèle INVEST

Une bonne User Story respecte les 6 critères **INVEST** :

| Lettre | Critère                           | Signification                               |
| ------ | --------------------------------- | ------------------------------------------- |
| **I**  | _Independent_ (Indépendante)      | réalisable seule, sans dépendre d'une autre |
| **N**  | _Negotiable_ (Négociable)         | ouverte à la discussion, pas figée          |
| **V**  | _Valuable_ (Apporte de la valeur) | utile pour l'utilisateur ou le client       |
| **E**  | _Estimable_ (Estimable)           | l'équipe peut évaluer l'effort nécessaire   |
| **S**  | _Small_ (Petite)                  | assez petite pour tenir dans une itération  |
| **T**  | _Testable_ (Testable)             | on peut vérifier qu'elle est réussie        |

---

## 5. Bonne User Story vs Mauvaise User Story

### ❌ Exemple 1 — trop technique, sans valeur utilisateur

> _« En tant qu'utilisateur, je veux une base de données MySQL. »_

**Pourquoi c'est mauvais :**

- Parle de **solution technique**, pas d'un besoin utilisateur.
- Aucun **bénéfice** (« afin de » manquant).
- « Utilisateur » est trop vague.

✅ **Version corrigée :**

> En tant que **client**, je veux **retrouver l'historique de mes commandes** afin de **suivre mes achats passés**.

---

### ❌ Exemple 2 — trop grosse (c'est un « Epic », pas une story)

> _« En tant que client, je veux gérer entièrement mon compte. »_

**Pourquoi c'est mauvais :**

- Beaucoup trop **large** : impossible à estimer ou à livrer en une fois (viole _Small_).

✅ **Découpée en plusieurs stories :**

> - …je veux **modifier mon adresse e-mail**…
> - …je veux **changer mon mot de passe**…
> - …je veux **consulter mes commandes**…

---

### ❌ Exemple 3 — non testable / non mesurable

> _« En tant qu'utilisateur, je veux que le site soit rapide. »_

**Pourquoi c'est mauvais :**

- « Rapide » n'est pas **mesurable** : impossible de prouver que c'est réussi (viole _Testable_).

✅ **Version corrigée (avec critère mesurable) :**

> En tant que **visiteur**, je veux que **la page d'accueil se charge en moins de 2 secondes** afin de **ne pas quitter le site par impatience**.

---

### Tableau récapitulatif : les pièges à éviter

| Mauvaise story                  | Problème                   | Solution                                   |
| ------------------------------- | -------------------------- | ------------------------------------------ |
| « je veux une base de données » | technique, pas utilisateur | exprimer le **besoin**, pas la solution    |
| « je veux gérer mon compte »    | trop grosse                | **découper** en petites stories            |
| « je veux un site rapide »      | non testable               | ajouter un **critère mesurable**           |
| « En tant qu'utilisateur… »     | rôle trop vague            | nommer un **rôle précis** (client, admin…) |
| oubli du « afin de »            | pas de valeur visible      | toujours justifier le **bénéfice**         |

---

## 6. À ne pas confondre

| Terme              | Définition                                  | Taille          |
| ------------------ | ------------------------------------------- | --------------- |
| **Thème / Epic**   | gros ensemble de besoins                    | très grand      |
| **User Story**     | un besoin utilisateur précis                | petit, livrable |
| **Tâche** (_task_) | une action technique pour réaliser la story | très petit      |

> Hiérarchie : **Epic → plusieurs User Stories → plusieurs Tâches**.

**User Story ≠ Cas d'utilisation (UML)** :

- La **User Story** est _courte, informelle, orientée valeur_, et lance une conversation.
- Le **cas d'utilisation** est _plus détaillé et structuré_ (scénarios, acteurs, étapes).

---

## 7. Les Abuser Stories (récits d'utilisateur malveillant)

### a) Définition

Une **Abuser Story** (aussi appelée _evil user story_ ou _misuser story_) est l'**inverse** d'une User Story : elle décrit ce qu'un **utilisateur malveillant** (attaquant, fraudeur, abuseur) **chercherait à faire** pour nuire au système ou en abuser.

Là où la User Story exprime un besoin **légitime** apportant de la **valeur**, l'Abuser Story exprime une **intention nuisible**. C'est l'équivalent agile et léger des **« cas de mauvaise utilisation »** (_misuse cases_) du _threat modeling_.

### b) À quoi ça sert ?

| Objectif                        | Explication                                              |
| ------------------------------- | -------------------------------------------------------- |
| **Anticiper les menaces**       | identifier les risques de sécurité **dès la conception** |
| **Sécurité by design**          | intégrer la sécurité tôt, pas après coup                 |
| **Faire émerger des exigences** | chaque menace appelle une protection                     |
| **Compléter les User Stories**  | c'est « le négatif de la photo » du besoin               |

### c) Le format

Il reprend la structure de la User Story, mais du point de vue de l'attaquant :

> **En tant qu'**[attaquant / rôle malveillant],
> **je veux** [action malveillante]
> **afin de** [objectif nuisible].

**Exemple :**

> En tant que **pirate**, je veux **essayer de nombreux mots de passe sur un compte** afin **d'accéder à un compte qui n'est pas le mien**.

> ⚠️ Important : une abuser story décrit l'**intention** et l'**objectif** de l'attaquant — pas un mode opératoire détaillé. Le but est de **se protéger**, pas d'apprendre à attaquer.

### d) De l'Abuser Story à la contre-mesure

C'est l'étape clé : chaque abuser story doit déboucher sur une **contre-mesure**, qui devient elle-même une **User Story de sécurité**.

| Étape                      | Exemple                                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 🦹 **Abuser story**        | « je veux tester beaucoup de mots de passe afin d'accéder à un compte »                                                                 |
| 🛡️ **Contre-mesure**       | limiter le nombre de tentatives de connexion                                                                                            |
| ✅ **Security user story** | « En tant que **système**, je veux **bloquer le compte après plusieurs échecs** afin de **prévenir les attaques par essais répétés**. » |

### e) User Story vs Abuser Story

|                      | User Story                         | Abuser Story                                  |
| -------------------- | ---------------------------------- | --------------------------------------------- |
| **Acteur**           | utilisateur légitime               | acteur malveillant                            |
| **Intention**        | obtenir de la valeur               | nuire / abuser                                |
| **Résultat attendu** | une fonctionnalité                 | une **protection** (contre-mesure)            |
| **Question posée**   | « que veut faire l'utilisateur ? » | « comment pourrait-on attaquer le système ? » |

### f) Bonnes pratiques

✅ **À faire**

- Toujours **associer une contre-mesure** à chaque abuser story.
- Rester au niveau de l'**objectif** de l'attaquant, sans détailler la technique d'attaque.
- Impliquer un **profil sécurité** et penser aux différents types de menaces (vol de données, usurpation, fraude…).

❌ **À éviter**

- Écrire une abuser story sans en tirer de **protection** (sinon elle ne sert à rien).
- Confondre **menace** (ce que veut l'attaquant) et **vulnérabilité** (la faille qui le permet).

---

## Résumé express (à mémoriser)

- **User Story** = besoin **court**, exprimé **du point de vue utilisateur**, centré sur la **valeur**.
- **Format** : _En tant que [rôle], je veux [action] afin de [bénéfice]_.
- **Les 3 C** : Card, Conversation, Confirmation.
- **Bonne story = INVEST** : Indépendante, Négociable, Valeur, Estimable, Small (petite), Testable.
- **Mauvaises stories** : trop techniques, trop grosses, non testables, rôle vague, sans bénéfice.
- Complétée par des **critères d'acceptation** (Étant donné / Quand / Alors).
- **Abuser story** = l'**inverse** d'une user story : le besoin d'un **attaquant**, qui sert à identifier les **menaces** et à en déduire des **protections** (contre-mesures).

## Correction

Hiérarchie des droits :

- `Visiteur <-- Membres <-- Auteur <-- Admin`

| En tant que | je souhaite pouvoir                                                 | afin de                                              |
| ----------- | ------------------------------------------------------------------- | ---------------------------------------------------- |
| visiteur    | accéder à une page d'accueil                                        | prévisualiser le contenu du site                     |
| visiteur    | accéder à un formulaire de connexion                                | pouvoir me connecter                                 |
| visiteur    | accéder à un formulaire de création de compte                       | pouvoir créer un compte                              |
| visiteur    | réinitialiser mon mot de passe                                      | palier à un éventuel oubli                           |
| visiteur    | lister un échantillon de quiz récents                               | pouvoir prévisualiser quelques quiz existants        |
| membre      | lister l'intégralité des quiz                                       |                                                      |
| membre      | lister les thèmes de la plateforme                                  |                                                      |
| membre      | lister les quiz d'un thème donné                                    |                                                      |
| membre      | jouer un quiz                                                       | répondre aux questions de ce quiz                    |
| membre      | obtenir mon score sur un quiz                                       |                                                      |
| membre      | visualiser mes bonnes et mauvaises réponses                         |                                                      |
| membre      | lister l'ensemble des quiz joués                                    | connaitre mes scores                                 |
| membre      | rechercher un quiz                                                  | le trouver un quiz via un ou plusieurs mots clés     |
| membre      | supprimer mon compte                                                | supprimer mes informations personnelles              |
| membre      | me déconnecter                                                      |                                                      |
| auteur      | lister les quiz que j'ai créé                                       |                                                      |
| auteur      | créer un nouveau quiz                                               | d'élargir le catalogue de quiz                       |
| auteur      | accéder au formulaire d'édition d'un quiz                           |                                                      |
| auteur      | ajouter une question d'un quiz                                      |                                                      |
| auteur      | modifier une question d'un quiz                                     |                                                      |
| auteur      | supprimer une question d'un quiz                                    |                                                      |
| auteur      | ajouter une proposition à un quiz                                   |                                                      |
| auteur      | modifier une proposition à un quiz                                  |                                                      |
| auteur      | ajouter une proposition à un quiz                                   |                                                      |
| auteur      | accéder aux scores des utilisateurs qui ont joué mon quiz           | connaitre sa bonne/mauvaise réussite                 |
| admin       | ajouter un thème                                                    | étendre le pool de thèmes assignables aux quiz       |
| admin       | modifier un thème                                                   |                                                      |
| admin       | supprimer un thème                                                  |                                                      |
| admin       | ajouter un niveau de difficulté                                     | étendre le pool de niveaux assignables aux questions |
| admin       | modifier un niveau de difficulté                                    |                                                      |
| admin       | supprimer un niveau de difficulté                                   |                                                      |
| admin       | consulter le nombre de questions associés à un niveau de difficulté |                                                      |
| admin       | modifier le rôle d'un utilisateur                                   |                                                      |
