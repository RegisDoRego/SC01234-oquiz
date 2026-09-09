// On importe le test runner
import { describe, it } from "node:test";

// On importe la bibliothèque d'assertion
import assert from "node:assert";

describe("[GET] /api/users", () => {

    it("test A", async () => {
        console.log("TEST 1")
        assert.ok("true")

    })
    it("test B", async () => {
        console.log("TEST 2")
        assert.ok("true")
    })
    it("test C", async () => {
        console.log("TEST 3")
        assert.ok("true")
    })
    it("test D", async () => {
        console.log("TEST 4")
        assert.ok("true")
    })
    
})