import { Router } from "express";
import * as logController from '../controllers/log.controller.ts'

export const router = Router(); 

// POST /api/logs --> enregistrer un nouveau log
router.post("/logs", logController.createLog);

// GET /api/logs --> récupérer tous les logs
router.get("/logs", logController.getLogs);

// GET /api/logs/:id --> récupérer un log en particulier selon son id
router.get("/logs/:id", logController.getLogById);
router.get("/logs/:option", logController.getLogs);

router.post("/logs/batch", logController.createBatch);