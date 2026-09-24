import { NextFunction, Request, Response } from "express";
import { randomUUID } from "node:crypto";
import type winston from "winston";
import { logger } from '../lib/logger.ts';

export async function logMiddleware(req: Request, res: Response, next: NextFunction) {

  // identifiant de la requete
  const id = req.get('x-request-id') || randomUUID();

  // injecter dans la requete, à la propriété requestId l'id calculé ou récupéré des entêtes
  req.requestId = id;

  // injecter dans l'entête de la réponse, l'id de la requête
  res.setHeader('x-request-id', id);

  // créer un nouveau logger winston dédié aux log des requêtes
  // child crée une copier d'un logger winston et prend en argument les informations à ajouter systématiquement dans tous ses log
  const httpLogger: winston.Logger = logger.child({ requestId: id });
  // injecter le nouveau logger dans la requete
  req.logger = httpLogger;

  // heure de maintenant à la nano seconde pré
  const start = process.hrtime.bigint();

  // on ficnish sur la réponse --> prend en argument une fonction anonyme
  // la fonction est appellée automatiquement lorsque la réponse est "finish", donc terminée et envoyée
  // mécanisme fourni par express pour effectuer un traitement (appeler la fonction anonyme) systématiquement quand la requete est envoyé
  res.on('finish', () => {
    // code exécuté dès que la réponse est envoyée
    // par exemple, dans les controller, à l'instruction res.status().json()
    // res.status().json() --> déclenche l'envois de la réponse et l'exécution du code qui suit

    // calcul le temps de traitement de la requete en milliseconde
    const duration = Number(process.hrtime.bigint() - start) / 1e6; // divisé par 1 exposant 6

    // utilise le logger de la requete (avec requestId)
    req.logger?.http('HTTP request', {
      method: req.method, // methode HTTP utilisée (GET, POST, PATCH, etc)
      path: req.originalUrl, // chemin du endpoint
      status: res.statusCode, // status code de la réponse
      durationMs: duration, // durée de traitement de la requete
      ip: req.ip, // ip du client
      userAgent: req.get('user-agent'), // user agent du client
      // etc
    });
  });

  next(); 
}