// On importe "describe" et "it" de node:test (notre test runner)
// "it" est remplaçable par "test" si voulu, c'est la même chose.
import { describe, it, test } from "node:test";

// On importe notre bibliothèque d'assertion (node:assert)
import assert from "node:assert";

// On importe la fonction que l'on souhaite tester
import { isValidPassword } from "./validators.ts";


// Exemple de test unitaire, essayez de les écrires en anglais ! :)
it("should return true when the password meet all requirements", () => {
    // On va utiliser la méthode AAA: Arrange, Act, Assert
    // Arrange: Mise en place des données nécessaire au test
    const password = "Azerty123!"

    // Act: Execution de la fonction à tester
    const result = isValidPassword(password)

    // Assert: Vérification du bon fonctionnement
    assert.strictEqual(result, true)
})

test("should return false when the password meet 0 requirement", () => {
    // On va utiliser la méthode AAA: Arrange, Act, Assert
    // Arrange: Mise en place des données nécessaire au test
    const password = ""

    // Act: Execution de la fonction à tester
    const result = isValidPassword(password)

    // Assert: Vérification du bon fonctionnement
    assert.strictEqual(result, false)
})