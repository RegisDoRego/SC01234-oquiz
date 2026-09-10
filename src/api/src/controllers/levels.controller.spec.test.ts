import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";

describe("[GET] /api/levels", () => {

    it("should return an empty array if there is no data on database", async () => {
        // Arrange
        // On a pas besoin de préparer de données puisque l'on veut que le tableau soit vide !

        // Act
        const httpResponse = await fetch("http://localhost:7357/api/levels")
        const body = await httpResponse.json()

        // Assert
        // assert.deepStrictEqual(body, []) - cf voir cours SC02E04
        assert.strictEqual(body.length, 0)
    })

    it("should return 2 levels if there is 2 levels on database", async () => {
        // Arrange
        const levels = await prisma.level.createManyAndReturn({
            data: [
                {name: "facile"},
                {name: "difficile"}
            ]
        })

        // Act
        const httpResponse = await fetch("http://localhost:7357/api/levels")
        const body = await httpResponse.json()

        // Assert
        // La longueur du tableau est bien de 2 même si les positions respective dans le tableau sont 0 et 1
        assert.strictEqual(body.length, 2)
        // On vérifie que les données récupérée sont bien celle que l'on a insérée
        assert.strictEqual(body[0].name, levels[0].name)
        assert.strictEqual(body[1].name, levels[1].name)

    })

    it("should return all properties of levels", async () => {
        // Arrange
        // On crée un seul level, pas besoin d'en créer plus puisque ici on souhaite vérifier que nous avons toutes les propriétés
        await prisma.level.create({
            data: {name: "facile"}
        })

        // Act
        const httpResponse = await fetch("http://localhost:7357/api/levels")
        const body = await httpResponse.json()

        // Assert
        assert.ok(body[0].id)
        assert.ok(body[0].name)
        assert.ok(body[0].createdAt)
        assert.ok(body[0].updatedAt)

    })
})

describe("[GET] /api/levels/:id", () => {

    it("should return level with the expected properties (id, name, createdAt, updatedAt)", async () => {
        // Arrange
        // On insère une donnée en BDD
        const level = await prisma.level.create({
            data: {name: "facile"}
        })

        // Act
        // Cette écriture est également possible : const httpResponse = await fetch("http://localhost:7357/api/levels/" + level.id)
        const httpResponse = await fetch(`http://localhost:7357/api/levels/${level.id}`)
        const body = await httpResponse.json()

        // Assert
        // On vérifie que l'on récupère bien les bonnes propriétés
        assert.ok(body.id)
        assert.ok(body.name)
        assert.ok(body.createdAt)
        assert.ok(body.updatedAt)

        // On vérifie que le level ajouté est bien en BDD
        assert.strictEqual(body.name, level.name)

    })

    it("should return a 404 error if the level doesn't exist", async () => {
        // Arrange
        // Nous n'avons rien à faire ici

        // Act
        const httpResponse = await fetch(`http://localhost:7357/api/levels/999`)

        // Assert
        assert.strictEqual(httpResponse.status, 404)
    })

})

describe("[POST] /api/levels", () => {

    it("should create a level in the database", async () => {
        // Arrange
        const body = { name: "mon nouveau level" };

        // Act
        await fetch("http://localhost:7357/api/levels", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body)
        })

        // Assert
        const createdLevel = await prisma.level.findFirst({ where: { name: "mon nouveau level" } });
        assert.ok(createdLevel);
        assert.strictEqual(createdLevel.name, body.name)
    });
});

describe("[GET] /api/levels", () => {
    it("should return all levels in the database", async () => {
        const levels = await prisma.level.createManyAndReturn({
            data: [
                { name: "facile" },
                { name: "difficile" },
                { name: "expert" }
            ]
        })
        // Act
        const response = await fetch("http://localhost:7357/api/levels");
        const foundlevels = await response.json();

        // Assert
        assert.ok(Array.isArray(foundlevels));
    });
});

describe("[GET] /api/levels", () => {
    it("should return an empty array if there are no levels in the database", async () => {
        // Act
        const response = await fetch("http://localhost:7357/api/levels");
        const levels = await response.json();

        // Assert
        assert.ok(Array.isArray(levels));
        assert.strictEqual(levels.length, 0);
    });
});

describe("[GET] /api/levels/:id", () => {
    it("should return a 404 if the level does not exist", async () => {
        // Arrange
        const response = await fetch("http://localhost:7357/api/levels/999");

        // Assert
        assert.strictEqual(response.status, 404);
    });
});

describe("[GET] /api/levels/:id", () => {
    it("should return the level if it exists", async () => {
        // Arrange
        const createdLevel = await prisma.level.create({ data: { name: "existing level" } });

        // Act
        const response = await fetch(`http://localhost:7357/api/levels/${createdLevel.id}`);
        const level = await response.json();

        // Assert
        assert.strictEqual(level.name, "existing level");
    });
});
