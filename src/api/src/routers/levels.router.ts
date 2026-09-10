import { Router } from "express";
import * as levelController from "../controllers/levels.controller.ts";

export const router = Router();

// Création d'un niveau
router.get("/levels", levelController.getLevels);
router.get("/levels/:id", levelController.getLevelById);
router.post("/levels", levelController.createLevel);
router.patch("/levels/:id", levelController.updateLevel);
router.delete("/levels/:id", levelController.deleteLevel);
