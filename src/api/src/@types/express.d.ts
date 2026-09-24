import { Request } from "express";
import { Role } from "../../generated/prisma/enums.ts";
import type winston from "winston";

declare global { // déclare une modification "globale" pour toute l'API
  namespace Express { // ça concerne un type déclaré par Express
    interface Request { // je modifie l'interface Request
      requestId?: string; // ajoute une nouvelle propriété : requestId
      logger?: winston.Logger;
    }
  }
}

// définition de ma propre request qui hérite de Request fournie par Express
// elle possède toutes les propriétés de Request
// avec en plus userId et userRole
export interface AuthenticatedRequest extends Request {

  // ici on hérite, donc on récupère tout ce qui constitue Request définie par express

  // ? pour indiquer que la propriété est optionnelle
  userId?: number,
  userRole?: Role,
}