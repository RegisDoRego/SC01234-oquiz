import express from "express";
import { router as apiRouter } from "./routers/index.router.ts";
import cors from "cors";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";
import { config } from "../config.ts";
import cookieParser from "cookie-parser";

export const app = express();

// origin: config.allowedOrigins --> indique au naviguateur qu'on accepte des requêtes depuis le front (URL configurée dans le .env)
// credentials: true --> autorise les cookies venant du front
app.use(cors({ origin: config.allowedOrigins, credentials: true}));

app.use(express.json());

app.use(cookieParser()); // pour lire les cookies plus facilement

// je branche le middleware apiRouter sur la router "/api"
/// https://expressjs.com/fr/5x/guide/using-middleware/
app.use("/api", apiRouter);

// Not found middleware
app.use(notFoundMiddleware);

// Global error middleware
app.use(globalErrorHandler);