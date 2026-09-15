import { Router } from "express";
import * as levelController from "../controllers/levels.controller.ts";
import { checkRole } from "../middlewares/access-control.middleware.ts";
import { Role } from "../../generated/prisma/enums.ts";

export const router = Router();

// Récupération de tous les niveaux
router.get("/levels", checkRole([Role.admin, Role.author, Role.member]), levelController.getAllLevels);

// Récupération d'un niveau
router.get("/levels/:id", checkRole([Role.admin, Role.author, Role.member]), levelController.getLevel);

// Création d'un niveau
router.post("/levels", checkRole([Role.admin, Role.author]), levelController.createLevel);

// Modification d'un niveau
router.patch("/levels/:id", checkRole([Role.admin, Role.author]), levelController.updateLevel);

// Supprimer un niveau
router.delete("/levels/:id", checkRole([Role.admin, Role.author]), levelController.deleteLevel);
