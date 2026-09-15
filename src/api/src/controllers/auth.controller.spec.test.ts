// On importe le test runner
import { describe, it } from "node:test";
// On importe la bibliothèque d'assertion
import assert from "node:assert";
// On importe prisma pour pouvoir faire les opérations sur la BDD
import { prisma } from "../models/index.ts";

// requester axios pour envoyer des requetes HTTP plus facilement
import { requester } from '../../test/index.ts';
// réponse axios
import { AxiosResponse } from "axios";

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

    // l'utilisateur est bien enregistré dans la BDD ?
    const alice = await prisma.user.findFirst({ where: { email: ALICE.email } });
    assert.ok(alice);
    assert.strictEqual(alice.firstname, ALICE.firstname);
    assert.strictEqual(alice.lastname, ALICE.lastname);
    assert.strictEqual(alice.email, ALICE.email);
    // le mot de passe commence bien par "argon2id" ?
    assert.match(alice.password, /\$argon2id/); 
 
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

    // test accessCookie existe dans la réponse
    const accessCookie = getCookieFromResponse(response, "accessToken");
    assert.ok(accessCookie, "accessCookie n'existe pas");

    // test refreshCookie existe dans la réponse
    const refreshCookie = getCookieFromResponse(response, "refreshToken");
    assert.ok(refreshCookie, "refreshCookie n'existe pas");

    // TODO tester les options enregistrées dans les cookies --> des expressions régulières en masse !
  });
});

// ===========
// ** UTILS **
// ===========

// Exemple de cookies présents dans une réponse HTTP (dans l'entête de la réponse, tout est sur une seule ligne de texte) : 
// set-cookie: 
//     accessToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc4OTQ0NzA1OCwiZXhwIjoxNzg5NDUwNjU4fQ.4LFbtgj6USp-xa6xAqGgX4FZsDKMxA_FdazNvhCwImc; 
//                 Max-Age=3600; Path=/; Expires=Tue, 15 Sep 2026 05:37:38 GMT; HttpOnly; Secure; SameSite=None, 
//     refreshToken=VoCM%2B8oGBjkrpNSXduyUyINytUDT6gwUTywyYZNAjzfkY5r2feuFQ%2By4MWJWoKyxFJpd0e6YxKowrpey%2BU34OvgTxdmOZDRIOYEdFdTwDxLWH2tLWHXm%2F3KC%2FJSrue5TAidakZCWKnaTcYO4KgHTYPzjCrOoBU%2Bq0P2pEHTOI7rRnnYHYFIY0xDmtHND8dkGKTFLbaZ6rRxlzgPTUMSHkdOCI3NkNR2AsUuXr%2FyMTsm6LVYf6SUoTRvpLYznqFD6KLRpdF3meI8G20mu%2BWvUZ3G5IfWbxCs7y6xl4X2uW75nKngb%2BVxx2NXabqo6BHj3mBFGuhBz52BgbpmI5Z1R7Q%3D%3D; 
//                  Max-Age=604800; Path=/api/auth/refresh; Expires=Tue, 22 Sep 2026 04:37:38 GMT; HttpOnly; Secure; SameSite=None
function getCookieFromResponse(res: AxiosResponse, tokenName: string): string {
  // récupère tous les cookies de la réponse sous forme de tableau ou un tableau vide
  // chaque case du tableau contient un cookie : un string "<nom>=<valeur>; <options>"
  const cookies: Array<string> = res.headers['set-cookie'] ?? []; 

  // retourne tout le cookie : "<nom>=<valeur>; <options>" ou un string vide
  return cookies.find(cookie => cookie.startsWith(`${tokenName}=`)) ?? ""; 
}