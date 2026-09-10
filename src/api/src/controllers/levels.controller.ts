// Il faut importer les typages de res et req en typescript
import type { Request, Response } from "express";

// On importe prisma pour pouvoir appeller la BDD
import { prisma } from "../models/index.ts";

// On importe Zod (c'est comme joi)
// CF : https://zod.dev
import * as z from "zod";

export async function getAllLevels(req: Request, res: Response) {

    // Récupérer tous les levels depuis la BDD
    const levels:Array<object> = await prisma.level.findMany();

    // On retourne les levels
    res.status(200).json(levels)
}

export async function getLevel(req: Request, res: Response) {

    // On récupère le paramètre
    const id:number = Number(req.params.id)

    // Récupère un level depuis la BDD
    const level:object | null = await prisma.level.findUnique({where: { id }})

    // On retourne le level
    res.status(200).json(level)
}

export async function createLevel(req: Request, res: Response) {

    try {
        // Créer notre schéma Zod
        const Level = z.object({
            name: z.string().min(1)
        });

        // On va valider notre donner récupérée du body avec Zod
        const data = Level.parse(req.body);

        // On insère en BDD notre donnée
        const createdLevel = await prisma.level.create({ data })

        res.status(201).json(createdLevel)

    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }

}

export function updateLevel(req: Request, res: Response) {
    res.status(200).json({message: "updateLevel"})
}

export function deleteLevel(req: Request, res: Response) {
    res.status(200).json({message: "deleteLevel"})
}