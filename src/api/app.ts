import express from 'express';
import { router as apiRouter } from "./routers/intex.router.ts";

export const app = express();

app.use(express.json());
app.use("/api", apiRouter); 
