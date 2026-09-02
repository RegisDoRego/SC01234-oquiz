# ACID

## Définition générale

**ACID** est un acronyme qui désigne les quatre propriétés fondamentales qu'une transaction doit garantir dans un système de gestion de base de données relationnelle (SGBDR) pour assurer la fiabilité des traitements, même en cas de panne, d'erreur ou d'accès concurrents.

Une **transaction** est un ensemble d'opérations (lectures/écritures) traité comme une unité indivisible : soit toutes les opérations réussissent, soit aucune n'est appliquée.

---

## A — Atomicité (_Atomicity_)

Une transaction est **tout ou rien**. Si une seule opération de la transaction échoue, l'ensemble des modifications est annulé (_rollback_), comme si la transaction n'avait jamais eu lieu.

**Exemple :** un virement bancaire débite un compte A et crédite un compte B. Si le crédit sur B échoue après le débit sur A, l'atomicité garantit que le débit sur A est annulé.

---

## C — Cohérence (_Consistency_)

Une transaction fait passer la base de données d'un état valide à un autre état valide, en respectant toutes les règles définies (contraintes d'intégrité, clés étrangères, triggers, types de données, etc.).

**Exemple :** si une contrainte impose qu'un solde de compte ne peut pas être négatif, aucune transaction ne peut aboutir à un solde négatif.

---

## I — Isolation

Les transactions exécutées simultanément ne doivent pas interférer entre elles. Le résultat final doit être identique à celui obtenu si les transactions avaient été exécutées **les unes après les autres**, de manière séquentielle.

**Exemple :** deux utilisateurs réservent en même temps la dernière place d'un événement ; l'isolation empêche que les deux réservations soient acceptées simultanément.

> Le niveau d'isolation (Read Uncommitted, Read Committed, Repeatable Read, Serializable) permet de doser le compromis entre cohérence stricte et performance.

---

## D — Durabilité (_Durability_)

Une fois qu'une transaction est validée (_commit_), ses effets sont **définitivement enregistrés**, même en cas de panne système (coupure de courant, crash serveur) juste après.

**Exemple :** après confirmation d'une commande en ligne, la commande reste enregistrée même si le serveur redémarre immédiatement après.

---

## Tableau récapitulatif

| Lettre | Propriété  | Garantit que…                                               |
| ------ | ---------- | ----------------------------------------------------------- |
| **A**  | Atomicité  | La transaction s'exécute entièrement ou pas du tout         |
| **C**  | Cohérence  | Les règles d'intégrité de la BDD sont toujours respectées   |
| **I**  | Isolation  | Les transactions concurrentes n'interfèrent pas entre elles |
| **D**  | Durabilité | Les données validées persistent, même après une panne       |

---

## Pourquoi c'est important ?

Les propriétés ACID sont essentielles dans les contextes où la fiabilité des données prime (banque, e-commerce, santé, réservation). Elles sont typiquement garanties par les SGBDR comme **PostgreSQL, MySQL (InnoDB), Oracle, SQL Server**.

> **À noter :** de nombreuses bases NoSQL (MongoDB, Cassandra…) privilégient historiquement le modèle **BASE** (_Basically Available, Soft state, Eventually consistent_), qui favorise la disponibilité et la scalabilité au détriment d'une cohérence immédiate. Cette distinction illustre un compromis classique en architecture de données (cf. théorème CAP).
