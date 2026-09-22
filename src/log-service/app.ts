import express from "express";
import cors from "cors";
import { config } from "./config.ts";
import { xss } from 'express-xss-sanitizer';
import helmet from "helmet";

export const app = express();

// protection contre les failles XSS
app.use(xss()); 

app.use(helmet()); 

// type de contenu JSON dans la body des requêtes
app.use(express.json());
