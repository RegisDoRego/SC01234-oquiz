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

  it("should respond 201", async () => {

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

  // TODO tester les cas où ça va mal 
  // * enregistrer 2 fois le même utilisateur ?
  // * mot de passe invalide ?
  // * email invalide ?
});

describe("[POST] /auth/login", () => {

  it("should respond 200", async () => {

    // données du formulaire de connexion : uniquement le login et le mot de passe
    const loginAlice = {
      email: ALICE.email,
      password: ALICE.password,
    };

    // FIXME : utiliser un before OU utiliser prisma pour enregistrer ALICE dans la BDD
    // enregistre ALICE dans la BDD avant de tester le login (quick and dirty)
    await requester.post('/auth/register', ALICE);

    // envois une requete POST /auth/login avec axios
    const response = await requester.post('/auth/login', loginAlice);

    // body de la réponse
    const bodyReponse = response.data;

    // test code reponse 200 OK
    assert.strictEqual(response.status, 200, JSON.stringify(bodyReponse));
  });
});

describe("[GET] /auth/me", () => {

  it("should respond 200", async () => {

    // données du formulaire de connexion : uniquement le login et le mot de passe
    const loginAlice = {
      email: ALICE.email,
      password: ALICE.password,
    };

    // FIXME : utiliser un before OU utiliser prisma pour enregistrer ALICE dans la BDD
    // enregistre ALICE dans la BDD avant de tester le login (quick and dirty)
    await requester.post('/auth/register', ALICE);

    // envoie une requete POST /auth/login avec axios
    const responseLogin = await requester.post('/auth/login', loginAlice);

    // body de la réponse
    const bodyReponseLogin = responseLogin.data;

    // test code reponse 200 OK
    assert.strictEqual(responseLogin.status, 200, JSON.stringify(bodyReponseLogin));

    // récupère le cookie d'authentification dans la réponse du login
    const cookie = responseLogin.headers['set-cookie'][0];

    // envoie une requete GET /auth/me avec axios et le cookie d'authentification
    const responseMe = await requester.get('/auth/me', {
      headers: {
        Cookie: cookie,
      },
    });

    // body de la réponse
    const bodyReponseMe = responseMe.data;

    // test code reponse 200 OK
    assert.strictEqual(responseMe.status, 200, JSON.stringify(bodyReponseMe));

    // test body de la réponse
    assert.ok(bodyReponseMe.id);
    assert.ok(bodyReponseMe.createdAt);
    assert.ok(bodyReponseMe.updatedAt);
    assert.strictEqual(bodyReponseMe.firstname, ALICE.firstname);
    assert.strictEqual(bodyReponseMe.lastname, ALICE.lastname);
    assert.strictEqual(bodyReponseMe.email, ALICE.email);

    // test que le password n'est pas dans le body de la réponse
    assert.ok(!bodyReponseMe.password);
  });
});