import { config } from "../../config.ts";
import { User } from "../../generated/prisma/client.ts";
import crypto from "node:crypto";
import jwt from "jsonwebtoken";

// définition générique des données d'un token
export interface Token {
  name: string; // accessToken ou refreshToken
  content: string; // string JWT ou une string aléatoire pour le refreshToken
  expiresInMS: number; // date d'expiration du token
}

// définition générique des données d'un cookie
export interface Cookie {
  token: Token; // interface token définie plus haut
  options: {
    // instructions pour le navigateur (attributs définis par les spec des cookies : https://httpwg.org/http-extensions/draft-ietf-httpbis-rfc6265bis.html)
    httpOnly: boolean; // true : non accessible aux script JS, seul le navigateur y a accès
    maxAge: number; // durée de conservation du cookie en ms --> supprime le cookie passé ce délais --> attention, ce delais porte sur le cookie, pas le token qu'il contient !
    sameSite: string; // Valeurs autorisées : "strict", "lax" ou "none"
    secure: boolean; // renvois ce cookie uniquement en HTTPS (exception pour localhost en HTTP --> pratique pour les tests ;)
    path: string; // endpoint où renvoyer le cookie "/" --> racine de l'API  ou "/api/auth/refresh" --> uniquement la route refresh de l'API
  };
}

// structure géénrique qui contient mes deux cookies à renvoyer au navigateur 
export interface AuthenticationCookies {
  accessCookie: Cookie;
  refreshCookie: Cookie;
}

// créer un token JWT qui contient le user id et une date d'expiration d'une heure
function generateAccessToken(user: User): Token {

  // payload du token JWT
  const payload = {
    userId: user.id,
  };

  // calcul du token JWT (string)
  const token = jwt.sign(payload, config.jwtSecret, { expiresIn: '1h' });

  // object Token à manipuler
  const accessToken: Token = {
    name: "accessToken",
    content: token, // JWT
    expiresInMS: 1 * 1000 * 60 * 60, // 1 heure
  };

  return accessToken;
}

// Créer un "access Cookie" qui va transporter le accessToken
export function newAccessCookie(token: Token): Cookie {

  return {
    token,
    options: {
      httpOnly: true,
      maxAge: token.expiresInMS, // même durée du vie que le token
      sameSite: "none",
      secure: true, // obligatoire avec sameSite: "none"
      path: "/", // renvoi le cookie pour tous les endpoints sous la racine /
    },
  };
}


// créer un identifiant unique à stocker en BDD avec une date d'expiration d'une semaine
function generateRefreshToken(): Token {

  // pour le refresh token il faut un identifiant unique, secrêt et non calculable à l'avance
  // une chaîne de caractère aléatoire suffisamment longue 
  // on stocke la string en base64 --> une manière d'encoder du texte de manière consise
  const randomKey = crypto.randomBytes(256).toString("base64");

  const refreshToken: Token = {
    name: "refreshToken",
    content: randomKey,
    expiresInMS: 1 * 1000 * 60 * 60 * 24 * 7, // 1 semaine
  };

  return refreshToken;
}


// Créer un "refresh Cookie" qui va transporter le refreshToken
export function newRefreshCookie(token: Token): Cookie {

  return {
    token,
    options: {
      httpOnly: true,
      maxAge: token.expiresInMS, // même durée du vie que le token
      sameSite: "none",
      secure: true, // obligatoire avec sameSite: "none"
      path: "/api/auth/refresh", // renvoi le cookie uniquement pour le endpoint /api/auth/refresh
    },
  };
}