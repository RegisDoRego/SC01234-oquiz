import { Router } from "express";
import { isConnected } from "../middlewares/access-control.middleware.ts";
import { router as authRouter } from "./auth.router.ts";
import { router as levelsRouter } from "./levels.router.ts";
import { router as tagRouter } from "./tag.router.ts";
import { router as usersRouter } from "./users.router.ts";

// import { router as quizzesRouter } from "./quizzes.router.ts";
// import { router as tagsRouter } from "./tags.router.ts";

export const router = Router();

router.use(authRouter);

// toutes les routes qui suivent sont accessibles uniquement si l'utilisateur est connecté
// connecté --> possède un accessToken valide
router.use(isConnected);

router.use(usersRouter);
router.use(levelsRouter);

router.use(tagRouter);
