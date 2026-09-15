import argon2 from "argon2";
import type { Request, Response } from "express";
import z from 'zod';
import { BadRequestError, ConflictError, UnauthorizedError } from "../lib/errors.ts";
import * as libTokens from "../lib/tokens.ts";
import { isValidPassword } from '../lib/validators.ts';
import { prisma } from "../models/index.ts";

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
    throw new BadRequestError("Password and confirmation do not match");
  }

  // password valide ?
  if (!isValidPassword(password)) {
    throw new BadRequestError("Password invalid");
  }

  // vérifier dans la BDD si l'email n'existe pas déjà ?
  const searchedUser = await prisma.user.findFirst({ where: { email } });
  if (searchedUser) {
    throw new ConflictError("User already exists");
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
  res.status(201).json(newUser);
}

export async function login(req: Request, res: Response) {

  // schema attendu du body
  const loginUserBodySchema = z.object({
    email: z.email(),
    password: z.string(),
  });

  // validation du body par Zod
  const { email, password } = await loginUserBodySchema.parseAsync(req.body);

  // rechercher l'utilisateur dans la BDD selon son email
  const searchedUser = await prisma.user.findFirst({ where: { email } });
  if (!searchedUser) {
    throw new UnauthorizedError("User does not exist");
  }

  // searchedUser.password --> mot de passe hashé et stocké dans la BDD
  // password --> mot de passe en clair reçu du body
  if (!await argon2.verify(searchedUser.password, password)) {
    throw new UnauthorizedError("Password invalid");
  }

  // générer les tokens avec leurs cookies
  const cookies = await libTokens.generateAuthenticationCookies(searchedUser);

  // début d'une transaction pour gérer les token stockés en BDD
  await prisma.$transaction(async (tx) => {
    // 1. revoquer tous les tokens de l'utilisateur
    await libTokens.revokeAllUserRefreshTokensInTx(tx, searchedUser.id);

    // nettoyage : supprime tous les token consommés (consumed true) et expirés de l'utilisateur
    await libTokens.clearUserRefreshTokenInTx(tx, searchedUser.id);

    // 2. créer un nouveau token valide (consumed false)
    // la contrainte unique sur [user_id + consumed: false] garanti qu'un utilisateur a un seul token valide
    await libTokens.createRefreshTokenInTx(tx, searchedUser.id, cookies.refreshCookie.token);
  });

  libTokens.insertCookieInResponse(res, cookies.accessCookie);
  libTokens.insertCookieInResponse(res, cookies.refreshCookie);

  res.status(200).json({ message: "success" });
}