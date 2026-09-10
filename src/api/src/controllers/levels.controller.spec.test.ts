import { describe, it } from "node:test";
import { prisma } from "../models/index.ts";
import assert from "node:assert";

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