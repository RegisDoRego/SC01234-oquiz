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
