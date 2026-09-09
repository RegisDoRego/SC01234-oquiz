import { Router } from "express";
import * as levelController from "../controllers/levels.controller.ts";

export const router = Router();

// Création d'un niveau
router.post("/levels", levelController.createLevel);
