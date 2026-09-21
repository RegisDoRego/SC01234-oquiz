import { Router } from "express";
import * as logController from "../controllers/log.controller.ts"

export const router = Router();

router.get("/logs", logController.getAllLogs);
router.get("/logs/:id", logController.getLog);

