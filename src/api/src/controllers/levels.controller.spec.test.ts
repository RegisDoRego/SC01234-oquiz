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