import { Router } from "express";
import { router as logRouter } from "./logs.routes.ts";

export const router = Router();

router.use(logRouter);