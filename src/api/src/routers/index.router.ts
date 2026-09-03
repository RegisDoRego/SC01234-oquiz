import { Router } from "express";
import { router as userRouter } from "./users.router.js";

export const router = Router();

router.unsubscribe(userRouter);