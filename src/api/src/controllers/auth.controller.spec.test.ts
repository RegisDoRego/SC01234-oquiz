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
// lib tokens
import * as libTokens from "../lib/tokens.ts";


// --------------------------------
// objet JS avec toutes les données qui viennent du formulaire d'inscription
const ALICE = {
  firstname: "Alice",
  lastname: "DOE",
  email: "alice@oclock.io",
  password: "Password!1234",
  confirm: "Password!1234",
};


// =========================
// ** POST /auth/register **
// =========================

// --------------------------------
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


// ======================
// ** POST /auth/login **
// ======================

// --------------------------------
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

    // test access token existe dans la réponse
    const accessToken = getTokenFromResponse(response, libTokens.ACCESS_COOKIE.name);
    assert.ok(accessToken, "access token n'existe pas");

    // test refreshCookie existe dans la réponse
    const refreshToken = getTokenFromResponse(response, libTokens.REFRESH_COOKIE.name);
    assert.ok(refreshToken, "refresh token n'existe pas");

    // TODO tester les options enregistrées dans les cookies --> des expressions régulières en masse !
    // TODO tester si l'access token (JWT) est valide + vérifier le contenu de sa payload
    // TODO tester si le refresh token est bien enregistré dans la BDD
  });
});


// ==================
// ** GET /auth/me **
// ==================

// --------------------------------
describe("[GET] /api/auth/me", () => {

  // login
  const loginAlice = {
    email: ALICE.email,
    password: ALICE.password,
  };

  it("should return ALICE's info", async () => {
    // register Alice
    await requester.post("/auth/register", ALICE);
    // login Alice
    const loginResponse = await requester.post("/auth/login", loginAlice);
    // récupère l'access token de la réponse pour l'injecter dans la prochaine requête
    const accessToken = getTokenFromResponse(loginResponse, libTokens.ACCESS_COOKIE.name);

    // requête GET /auth/me avec l'access cookie
    const response = await requester.get("/auth/me", {
      headers: { // injecte l'access token dans un cookie
        Cookie: `${libTokens.ACCESS_COOKIE.name}=${accessToken}`, // accessToken=<token value> 
      }
    });

    // compare le body de la réponse avec les données de test
    assert.strictEqual(response.status, 200, JSON.stringify(response.data));
    assert.strictEqual(response.data.firstname, ALICE.firstname);
    assert.strictEqual(response.data.lastname, ALICE.lastname);
    assert.strictEqual(response.data.email, ALICE.email);
    assert.ok(!response.data.password, "La réponse ne doit pas contenir le champ password");
  });
});


// =======================
// ** POST /auth/logout **
// =======================

// --------------------------------
describe("[POST] /api/auth/logout", () => {

  // login
  const loginAlice = {
    email: ALICE.email,
    password: ALICE.password,
  };

  it("Should logout user", async () => {

    // register Alice
    await requester.post("/auth/register", ALICE);
    // login Alice
    const loginResponse = await requester.post("/auth/login", loginAlice);
    // récupère l'access token de la réponse pour l'injecter dans la prochaine requête
    const accessToken = getTokenFromResponse(loginResponse, libTokens.ACCESS_COOKIE.name);

    // logout sans accessToken --> attendu 401
    let response = await requester.post("/auth/logout", { /* body vide */ }, {});
    assert.strictEqual(response.status, 401, JSON.stringify(response.data));

    // logout avec l'access token --> 204
    response = await requester.post("/auth/logout", { /* body vide */ }, {
      headers: { // injecte l'accessCookie dans l'entête de la requete 
        Cookie: `${libTokens.ACCESS_COOKIE.name}=${accessToken}`, // accessToken=<token value> 
      }
    });
    assert.strictEqual(response.status, 204, JSON.stringify(response.data));

    // extrait les token de la réponse
    const newAccessToken = getTokenFromResponse(response, libTokens.ACCESS_COOKIE.name);
    const newRefreshToken = getTokenFromResponse(response, libTokens.REFRESH_COOKIE.name);

    // les cookies sont vide
    assert.ok(!newAccessToken, "Nouveau access token existe");
    assert.ok(!newRefreshToken, "Nouveau refresh token existe");

    // TODO tester si le refresh token sont bien tous consommés dans la BDD
  });
});


// =============
// ** REFRESH **
// =============

// --------------------------------
describe("[POST] /api/auth/refresh", () => {

  // login
  const loginAlice = {
    email: ALICE.email,
    password: ALICE.password,
  };

  it("Should refresh tokens", async () => {

    // register Alice
    await requester.post("/auth/register", ALICE);
    // login Alice
    const loginResponse = await requester.post("/auth/login", loginAlice);
    // récupère le refresh token de la réponse pour l'injecter dans la prochaine requête
    const refreshToken = getTokenFromResponse(loginResponse, libTokens.REFRESH_COOKIE.name);

    // Act
    let response = await requester.post("/auth/refresh", { /* body vide */ }, {
      headers: { // injecte le refresh Cookie dans l'entête de la requete 
        Cookie: `${libTokens.REFRESH_COOKIE.name}=${refreshToken}`, // accessToken=<token value> 
      }
    });
    const newAccessToken = getTokenFromResponse(response, libTokens.ACCESS_COOKIE.name);
    const newRefreshToken = getTokenFromResponse(response, libTokens.ACCESS_COOKIE.name);

    // Assert
    assert.strictEqual(response.status, 200, JSON.stringify(response.data));
    assert.ok(newAccessToken, "Nouveau access token est manquant");
    assert.ok(newRefreshToken, "Nouveau refresh token est manquant");
    assert.notEqual(refreshToken, newRefreshToken, "Nouveau refresh token est identique a l'ancien");

    // TODO vérifier que le nouveau refresh token existe bien dans la BDD et est valide (non consommé)

    // tester une demande de refresh avec l'ancien token
    response = await requester.post("/auth/refresh", { /* body vide */ }, {
      headers: { // injecte le refresh Cookie dans l'entête de la requete 
        Cookie: `${libTokens.REFRESH_COOKIE.name}=${refreshToken}`, // accessToken=<token value> 
      }
    });
    assert.strictEqual(response.status, 401, JSON.stringify(response.data));
    
    // TODO vérifier que le nouveau refresh token existe bien dans la BDD et est invalide (consommé)

    // tester une demande de refresh avec le nouveau refresh token
    response = await requester.post("/auth/refresh", { /* body vide */ }, {
      headers: {
        Cookie: newRefreshToken
      }
    });
    assert.strictEqual(response.status, 401, JSON.stringify(response.data));

    // TODO tester les cas suivants (compliqués à mettre en œuvre) :
    // - deux requêtes simultanées --> une seule doit réussir
    // - la création du token échoue --> rollback de la BDD et ancien token toujours utilisable
    // - un token expiré est refusé 

  });
});

// TODO tester les roles
// * membre peut accéder aux routes membre, mais pas aux autres routes
// * author peut accéder aux routes memebre + author, mais pas aux routes admin
// * admin peut accéder à toutes les routes
// faire les tests avec quelques routes - dans l'idéal, toutes les routes devraient être testées


// ===========
// ** UTILS **
// ===========

// Exemple de cookies présents dans une réponse HTTP (dans l'entête de la réponse, tout est sur une seule ligne de texte) : 
// set-cookie: 
//     accessToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc4OTQ0NzA1OCwiZXhwIjoxNzg5NDUwNjU4fQ.4LFbtgj6USp-xa6xAqGgX4FZsDKMxA_FdazNvhCwImc; 
//                 Max-Age=3600; Path=/; Expires=Tue, 15 Sep 2026 05:37:38 GMT; HttpOnly; Secure; SameSite=None, 
//     refreshToken=VoCM%2B8oGBjkrpNSXduyUyINytUDT6gwUTywyYZNAjzfkY5r2feuFQ%2By4MWJWoKyxFJpd0e6YxKowrpey%2BU34OvgTxdmOZDRIOYEdFdTwDxLWH2tLWHXm%2F3KC%2FJSrue5TAidakZCWKnaTcYO4KgHTYPzjCrOoBU%2Bq0P2pEHTOI7rRnnYHYFIY0xDmtHND8dkGKTFLbaZ6rRxlzgPTUMSHkdOCI3NkNR2AsUuXr%2FyMTsm6LVYf6SUoTRvpLYznqFD6KLRpdF3meI8G20mu%2BWvUZ3G5IfWbxCs7y6xl4X2uW75nKngb%2BVxx2NXabqo6BHj3mBFGuhBz52BgbpmI5Z1R7Q%3D%3D; 
//                  Max-Age=604800; Path=/api/auth/refresh; Expires=Tue, 22 Sep 2026 04:37:38 GMT; HttpOnly; Secure; SameSite=None
// --------------------------------
function findCookieFromResponse(res: AxiosResponse, tokenName: string): string {
  // récupère tous les cookies de la réponse sous forme de tableau ou un tableau vide
  // chaque case du tableau contient un cookie : un string "<nom>=<valeur>; <options>"
  const cookies: Array<string> = res.headers['set-cookie'] ?? [];

  // retourne tout le cookie : "<nom>=<valeur>; <options>" ou un string vide
  return cookies.find(cookie => cookie.startsWith(`${tokenName}=`)) ?? "";
}


// --------------------------------
function extractTokenFromCookie(cookie: string, tokenName: string): string {

  const regex = new RegExp(`^${tokenName}=([^;]+)(?:;|$)`); // regexp pour extraire le token du cookie
  const encodedToken = cookie.match(regex)?.[1] ?? ""; // extaction du token, retourne string vide si pas trouvé

  return decodeURIComponent(encodedToken); // les caractères spéciaux comme +, / et = peuvent devenir %2B, %2F et %3D dans le cookie, il faut les décoder avant de retourner le résultat
}


// --------------------------------
function getTokenFromResponse(res: AxiosResponse, tokenName: string): string {

  const cookie: string = findCookieFromResponse(res, tokenName);

  const token: string = extractTokenFromCookie(cookie, tokenName);

  return token;
}