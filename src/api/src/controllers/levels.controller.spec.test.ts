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
    });

});