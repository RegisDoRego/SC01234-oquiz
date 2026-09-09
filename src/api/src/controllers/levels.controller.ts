// Il faut importer les typages de res et req en typescript
import type { Request, Response } from "express";

// On importe prisma pour pouvoir appeller la BDD
import { prisma } from "../models/index.ts";

export function createLevel(req: Request, res: Response) {

    console.log(req.body)

    res.status(201).json({message: "ok"})

}