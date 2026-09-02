Je souhaite convevoir un moteur de recherche de Pizzas.
Il doit être possible de selectionner les ingrédients contenus ds la pizza
ainsi que son prix

créer le MCD minimal

indices :

- une pizza peut contenir plusieurs ingrédients
- un même ingrédient peut être utilisé dans plusieurs pizzas

ecrire une requête SQL pour selectionner les pizzas contenant des lardons et valant moins de 15 euros

---

Correction

MCD format Mocodo

```
PIZZA: nom, prix
:
COMPOSER, 1N PIZZA, 0N INGREDIENT
:
INGREDIENT: nom
```

pizza : id, name, price
ingredient: id, name
pizza_ingredient: id, pizza_id, ingredient_id

Nous on a 15 et lardon pour chercher les bonnes pizzas

```sql
SELECT p.* FROM "pizza" p
JOIN "pizza_ingredient" pz ON p."id" = pz."pizza_id"
JOIN "ingredient" i ON i.id = pz."ingredient_id"
WHERE i."name" = 'lardon' AND p.price < 15;
```
