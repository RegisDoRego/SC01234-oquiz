import { Router } from "express";
import { Role } from "../../generated/prisma/enums.ts";
import * as levelController from "../controllers/levels.controller.ts";
import { checkRoles } from "../middlewares/access-control.middleware.ts";

export const router = Router();

// Récupération de tous les niveaux
router.get("/levels", checkRoles([Role.admin, Role.author, Role.member]), levelController.getAllLevels);

// Récupération d'un niveau
router.get("/levels/:id", checkRoles([Role.admin, Role.author, Role.member]), levelController.getLevel);

// Création d'un niveau
router.post("/levels", checkRoles([Role.admin, Role.author]), levelController.createLevel);

// Modification d'un niveau
router.patch("/levels/:id", checkRoles([Role.admin, Role.author]), levelController.updateLevel);

// Supprimer un niveau
router.delete("/levels/:id", checkRoles([Role.admin, Role.author]), levelController.deleteLevel);
