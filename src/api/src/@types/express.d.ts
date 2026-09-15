import { Request } from "express";
import { Role } from "../../generated/prisma/enums.ts";

// définition de ma propre request qui hérite de Request fournie par Express
// elle possède toutes les propriétés de Request
// avec en plus userId et userRole
export interface AuthenticatedRequest extends Request {

  // ? pour indiquer que la propriété est optionnelle
  userId?: number,
  userRole?: Role,
}