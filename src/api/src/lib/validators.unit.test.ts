import {describe, it, test} from "node:test";
import assert from "node:assert";
import { isValidPassword } from "./validatiors.ts";

it("should return true if the password meeets all requirements", () => {
    assert.strictEqual(isValidPassword("Abcdefg1!"), true);
});

