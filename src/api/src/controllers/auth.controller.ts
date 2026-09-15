import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import z from 'zod';
import { isValidPassword } from '../lib/validators.ts';
import argon2 from "argon2";
import * as libTokens from "../lib/tokens.ts";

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
    throw new Error("User does not exist");
  }

  // searchedUser.password --> mot de passe hashé et stocké dans la BDD
  // password --> mot de passe en clair reçu du body
  if ( !await argon2.verify(searchedUser.password, password)) {
    throw new Error("Password invalid");
  } 
  
  // générer les tokens
  const cookies = await libTokens.generateAuthenticationCookies(searchedUser);

  // la fonction res.cookie prend 3 arguments :
  // - nom du cookie : string
  // - contenu du cookie : string
  // - options : objet JS
  res.cookie(cookies.accessCookie.token.name, cookies.accessCookie.token.content, cookies.accessCookie.options);
  res.cookie(cookies.refreshCookie.token.name, cookies.refreshCookie.token.content, cookies.refreshCookie.options);

  res.status(200).json({ message: "success" });
}

export async function me(req: Request, res: Response) {
}