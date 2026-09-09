import { Router } from "express";
import * as levelController from "../controllers/levels.controller.ts";

export const router = Router();

// Création d'un niveau
router.get("/api/levels", levelController.getLevels);
router.get("/api/levels/:id", levelController.getLevelById);
router.post("/api/levels", levelController.createLevel);
router.patch("/api/levels/:id", levelController.updateLevel);
router.delete("/api/levels/:id", levelController.deleteLevel);
