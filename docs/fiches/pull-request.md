# Fiche — Les Pull Requests (PR)

## Définition

Une **pull request** (PR), aussi appelée _merge request_ sur GitLab, est une **demande d'intégration** de modifications de code d'une branche vers une autre (en général vers la branche principale `main` ou `develop`).

C'est le mécanisme central de collaboration sur les plateformes comme **GitHub**, **GitLab** ou **Bitbucket** : on ne pousse pas directement son travail dans la branche principale, on propose ses changements et on les fait relire avant de les fusionner.

> En résumé : « Voici ce que j'ai changé, est-ce que vous pouvez le relire et l'intégrer ? »

---

## À quoi ça sert

- **Relecture du code** (_code review_) : un ou plusieurs collègues vérifient le travail avant intégration.
- **Discussion** : commenter ligne par ligne, suggérer des corrections.
- **Contrôle qualité** : déclencher des tests automatiques (CI) avant de fusionner.
- **Traçabilité** : garder un historique des décisions et des raisons d'un changement.
- **Protection de la branche principale** : éviter d'y introduire du code cassé.

---

## Cycle de vie d'une PR

1. **Créer une branche** à partir de `main` pour son travail.
2. **Coder** : faire des commits sur cette branche.
3. **Pousser** la branche sur le dépôt distant (_remote_).
4. **Ouvrir la PR** : décrire ce qui a changé et pourquoi.
5. **Revue** : les relecteurs commentent, demandent des modifications ou approuvent.
6. **Corriger** si besoin (nouveaux commits sur la même branche → la PR se met à jour automatiquement).
7. **Fusionner** (_merge_) une fois approuvée et les tests passés.
8. **Supprimer la branche** devenue inutile.

---

## Les commandes Git typiques

```bash
# 1. Partir d'une base à jour
git checkout main
git pull

# 2. Créer et basculer sur une nouvelle branche
git checkout -b feature/ma-fonctionnalite

# 3. Travailler, puis enregistrer
git add .
git commit -m "Ajoute la validation du formulaire"

# 4. Pousser la branche sur le distant
git push -u origin feature/ma-fonctionnalite
```

Ensuite, l'ouverture de la PR se fait **sur l'interface web** (GitHub/GitLab), ou avec la CLI GitHub :

```bash
gh pr create --title "Validation du formulaire" --body "Ajoute la vérification des champs."
```

---

## Composition d'une PR

| Élément                    | Rôle                                                      |
| -------------------------- | --------------------------------------------------------- |
| **Titre**                  | Résumé clair et court du changement                       |
| **Description**            | Le quoi, le pourquoi, le comment ; liens vers les tickets |
| **Branche source → cible** | D'où viennent les changements, où ils vont                |
| **Diff**                   | Visualisation des lignes ajoutées / supprimées            |
| **Reviewers**              | Personnes désignées pour relire                           |
| **Labels**                 | Étiquettes (`bug`, `feature`, `urgent`…)                  |
| **Checks / CI**            | Tests automatiques, lint, build                           |
| **Commentaires**           | Discussions générales ou ligne par ligne                  |

---

## Bonnes pratiques

- **PR petites et ciblées** : plus facile et plus rapide à relire qu'un énorme changement.
- **Un sujet par PR** : ne pas mélanger une correction de bug et une nouvelle fonctionnalité.
- **Titre et description explicites** : le relecteur doit comprendre sans deviner.
- **Relier au ticket** (ex. `Closes #42`) pour la traçabilité.
- **Vérifier que les tests passent** avant de demander une revue.
- **Répondre à tous les commentaires** plutôt que de les ignorer.
- **Relire son propre diff** avant de soumettre.
- **Rester courtois** dans les échanges : on critique le code, pas la personne.

---

## Stratégies de fusion (_merge_)

| Méthode              | Effet                                                           | Quand l'utiliser                                   |
| -------------------- | --------------------------------------------------------------- | -------------------------------------------------- |
| **Merge commit**     | Crée un commit de fusion, garde tout l'historique de la branche | Conserver le détail des commits                    |
| **Squash and merge** | Regroupe tous les commits en un seul                            | Garder un historique propre et linéaire            |
| **Rebase and merge** | Rejoue les commits sur la branche cible, sans commit de fusion  | Historique linéaire en gardant les commits séparés |

---

## Gérer les conflits

Un **conflit** survient quand deux branches modifient les mêmes lignes. Il faut alors :

```bash
git checkout feature/ma-fonctionnalite
git pull origin main          # ou git rebase origin/main
# Résoudre les conflits dans les fichiers marqués
git add .
git commit                    # (ou git rebase --continue)
git push
```

Les marqueurs de conflit dans un fichier ressemblent à :

```
<<<<<<< HEAD
ma version
=======
la version de l'autre branche
>>>>>>> main
```

Il faut choisir/combiner le bon code et supprimer les marqueurs.

---

## Vocabulaire clé

- **Fork** : copie personnelle d'un dépôt (souvent en open source) sur laquelle on travaille avant de proposer une PR au projet d'origine.
- **Upstream** : le dépôt d'origine dont on a fait un fork.
- **Draft PR** : PR « brouillon », ouverte mais pas encore prête à être relue.
- **Approve / Request changes** : approuver ou demander des modifications lors de la revue.
- **CI/CD** : intégration et déploiement continus ; les automatisations déclenchées par la PR.
- **Branch protection** : règles empêchant de fusionner sans approbation ou sans tests verts.

---

## Le b.a.-ba à retenir

> Une PR = **une branche** + **une demande de fusion** + **une relecture**.
> Petite, claire, testée, relue, puis fusionnée.
