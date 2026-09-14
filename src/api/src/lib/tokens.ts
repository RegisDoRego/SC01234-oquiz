import type { Response } from "express";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { config } from "../../config.ts";
import type { User } from "../../generated/prisma/client.ts";

// configuration de l'attribut "sameSite" pour les cookies
// sameSite indique au navigateur depuis quel site il peut renvoyer le cookie vers l'API
// il définit les autorisations d'envoi du cookie selon le site à l'origine de la requête
// ---
// Exemple : l'API est sur le domaine A.com et fournit un cookie. Le cookie appartient au domaine A.com
// le front est sur le domaine B.com est envoie des requêtes vers l'API (A.com)
// sameSite indique si le navigateur a le droit d'envoyer le cookie depuis le domaine B.com vers l'API sur A.com
// --
// ici un site correspond au protocole (HTTP ou HTTPS) + le nom de domaine
// https://front.example.com et https://api.example.com --> mêmes sites
// https://example.com et http://example.com --> protocoles différents --> sites différents
// https://front.example.com et https://autre.com --> domaines différents --> sites différents
export const SameSite = {
  // strict : autorise l'envois du cookie uniquement depuis le même site que l'API pour tout type de requêtes (GET, POST, PATCH, PUT, DELETE)
  // pratique si l'API et le FRONT sont sur le même site
  Strict: "strict",

  // lax : mode strict + autorise l'envoi du cookie depuis d'autres sites que l'API, mais uniquement pour des liens GET
  // pratique pour récupérer du contenu de l'API depuis un autre site
  Lax: "lax",

  // none : autorise l'envoi du cookie depuis d'autres sites que l'API pour tout type de requête
  // pratique si le front et l'API ne sont pas sur le même site
  // attention, dans ce cas le navigateur exige aussi le protocole HTTPS pour le partage du cookie
  // https://httpwg.org/http-extensions/draft-ietf-httpbis-rfc6265bis.html#section-5.7
  None: "none",
} as const;
export type SameSiteType = (typeof SameSite)[keyof typeof SameSite];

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
    sameSite: SameSiteType; // Valeurs autorisées : "strict", "lax" ou "none"
    secure: boolean; // renvois ce cookie uniquement en HTTPS (exception pour localhost en HTTP --> pratique pour les tests ;)
    path: string; // endpoint où renvoyer le cookie "/" --> racine de l'API  ou "/api/auth/refresh" --> uniquement la route refresh de l'API
  };
}

// structure géénrique qui contient mes deux cookies à renvoyer au navigateur 
export interface AuthenticationCookies {
  accessCookie: Cookie;
  refreshCookie: Cookie;
}

// créer les deux coockies à rencoyer dans la résponse 
export async function generateAuthenticationCookies(user: User): Promise<AuthenticationCookies> {
  // calcul du accessToken
  const accessToken: Token = generateAccessToken(user);

  // cookie de transport pour l'accessToken
  const accessCookie: Cookie = newAccessCookie(accessToken);

  // calcul du refreshToken
  const refreshToken: Token = generateRefreshToken();

  // cookie de transport pour le refreshToken
  const refreshCookie: Cookie = newRefreshCookie(refreshToken);

  return {
    accessCookie,
    refreshCookie,
  };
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
      sameSite: SameSite.None,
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
      sameSite: SameSite.None,
      secure: true, // obligatoire avec sameSite: "none"
      path: "/api/auth/refresh", // renvoi le cookie uniquement pour le endpoint /api/auth/refresh
    },
  };
}

export function registerCookieInResponse(res: Response, cookie: Cookie): void {
  // la fonction res.cookie prend 3 arguments :
  // - nom du cookie : string
  // - valeur du cookie : string
  // - options : objet JS
  res.cookie(cookie.token.name, cookie.token.content, cookie.options);
}