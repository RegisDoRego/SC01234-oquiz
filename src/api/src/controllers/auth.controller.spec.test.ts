<<<<<<< HEAD
import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import z from 'zod';
import { isValidPassword } from '../lib/validators.ts';
import argon2 from "argon2";

export async function register(req: Request, res: Response) {

  // schema attendu du body
  const registerUserBodySchema = z.object({
    firstname: z.string().min(1),
    lastname: z.string().min(1),
    email: z.email(),
    password: z.string(),
    confirm: z.string(),
  });

  // validation du body par Zod
  const { firstname, lastname, email, password, confirm } = await registerUserBodySchema.parseAsync(req.body);

  // compare password / confirm
  if (password != confirm) {
    throw new Error("Password and confirmation do not match");
  }

  // password valide ?
  if (!isValidPassword(password)) {
    throw new Error("Password invalid");
  }

  // vérifier dans la BDD si l'email n'existe pas déjà ?
  const searchedUser = await prisma.user.findFirst({ where: { email } });
  if (searchedUser) {
    throw new Error("User already exists");
  }

  // hash du mot passe
  const hashedPassword = await argon2.hash(password);

  // registre le nouvel utilisateur dans la BDD
  // newUser contient le nouvel utilisateur créé
  const newUser = await prisma.user.create({
    data: {
      firstname,
      lastname,
      email,
      password: hashedPassword
    },
    omit: {
      password: true, // Le champ 'password' ne sera pas renvoyé dans la variable 'newUser'
    },
  });

  // renvois le code 201 avec le nouvel utilisateur créé
  res.status(201).json(newUser
  //   { // reconstruit l'itilisateur sans son mot de passe
  //   id: newUser.id,
  //   firstname: newUser.firstname,
  //   lastname: newUser.lastname,
  //   email: newUser.email,
  //   createdAt: newUser.createdAt,
  //   updatedAt: newUser.updatedAt,
  // }
);
}
=======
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
>>>>>>> a52ba36769741db67d1da869cbae6cae4508f013
