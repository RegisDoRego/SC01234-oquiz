// On importe le test runner
import { describe, it } from "node:test";

// On importe la bibliothèque d'assertion
import assert from "node:assert";

import { requester } from '../../test/index.ts';

// On importe prisma pour pouvoir faire les opérations sur la BDD
import { prisma } from "../models/index.ts";

// objet JS avec toutes les données qui viennent du formulaire d'inscription
const ALICE = {
  firstname: "Alice",
  lastname: "DOE",
  email: "alice@oclock.io",
  password: "Password!1234",
  confirm: "Password!1234",
};

describe("[POST] /auth/register", () => {

  // ===
  // Register Alice OK
  // ===

  it("should respond 201 CREATED", async () => {

    // envois une requete POST /auth/register avec axios
    const response = await requester.post('/auth/register', ALICE);

    // body de la réponse
    const bodyReponse = response.data;

    // test code reponse 201 CREATED
    assert.strictEqual(response.status, 201, JSON.stringify(bodyReponse));

    // test body de la réponse
    assert.ok(bodyReponse.id);
    assert.ok(bodyReponse.createdAt);
    assert.ok(bodyReponse.updatedAt);
    assert.strictEqual(bodyReponse.firstname, ALICE.firstname);
    assert.strictEqual(bodyReponse.lastname, ALICE.lastname);
    assert.strictEqual(bodyReponse.email, ALICE.email);

    // test que le password n'est pas dans le body de la réponse
    assert.ok(!bodyReponse.password);
    assert.ok(!bodyReponse.confirm);
  });

  // ===
  // Register Alice twice KO
  // ===

  it("should not register Alice twice", async () => {
    // enregistre Alice dans la BDD une première fois
    await requester.post("/auth/register", ALICE);

    // enregistre Alice une deuxième fois 
    const response = await requester.post("/auth/register", ALICE);
    // HTTP response code 409 CONFLICT
    assert.strictEqual(response.status, 409, JSON.stringify(response.data));
    // vérifie si Alice est une seule fois dans la BDD
    assert.strictEqual(await prisma.user.count({ where: { email: ALICE.email } }), 1,);
  });

  // ===
  // Register malformed user OK
  // ===

  it("should not register malformed user in database", async () => {
    // firstname invalid
    let response = await requester.post("/auth/register", {
      firstname: "",
      lastname: "DOE",
      email: "another@oclock.io",
      password: "Password!1234",
      confirm: "Password!1234",
    });
    assert.strictEqual(response.status, 400, JSON.stringify(response.data));

    // lastname invalid
    response = await requester.post("/auth/register", {
      firstname: "alice",
      lastname: "",
      email: "another@oclock.io",
      password: "Password!1234",
      confirm: "Password!1234",
    });
    assert.strictEqual(response.status, 400, JSON.stringify(response.data));

    // email invalid
    response = await requester.post("/auth/register", {
      firstname: "alice",
      lastname: "DOE",
      email: "my email",
      password: "Password!1234",
      confirm: "Password!1234",
    });
    assert.strictEqual(response.status, 400, JSON.stringify(response.data));

    // password too weak
    response = await requester.post("/auth/register", {
      firstname: "alice",
      lastname: "DOE",
      email: "another@oclock.io",
      password: "password",
      confirm: "password",
    });
    assert.strictEqual(response.status, 400, JSON.stringify(response.data));

    // password different
    response = await requester.post("/auth/register", {
      firstname: "alice",
      lastname: "DOE",
      email: "another@oclock.io",
      password: "Password!1234",
      confirm: "not the same",
    });
    assert.strictEqual(response.status, 400, JSON.stringify(response.data));
  });
});

describe("[POST] /auth/login", () => {

  it("should respond 200", async () => {

    // données du formulaire de connexion : uniquement le login et le mot de passe
    const loginAlice = {
      email: ALICE.email,
      password: ALICE.password,
    };

    // FIXME : utiliser un before OU prisma pour enregistrer ALICE dans la BDD
    // requete POST /register pour enregistrer ALICE dans la BDD avant de tester le login (quick and dirty)
    await requester.post('/auth/register', ALICE);

    // envois une requete POST /auth/login avec axios
    const response = await requester.post('/auth/login', loginAlice);

    // body de la réponse
    const bodyReponse = response.data;

    // test code reponse 200 OK
    assert.strictEqual(response.status, 200, JSON.stringify(bodyReponse));
  });


});