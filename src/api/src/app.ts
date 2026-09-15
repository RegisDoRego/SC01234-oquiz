import express from "express";
import { router as apiRouter } from "./routers/index.router.ts";
import cors from "cors";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";
import cookieParser from "cookie-parser";

export const app = express();

app.use(cors());
app.use(cookieParser());

app.use(express.json());

// je branche le middleware apiRouter sur la router "/api"
/// https://expressjs.com/fr/5x/guide/using-middleware/
app.use("/api", apiRouter);

// Not found middleware
app.use(notFoundMiddleware);

// Global error middleware
app.use(globalErrorHandler);