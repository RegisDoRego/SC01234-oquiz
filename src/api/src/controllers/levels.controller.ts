// Il faut importer les typages de res et req en typescript
import type { Request, Response } from "express";

// On importe prisma pour pouvoir appeller la BDD
import { prisma } from "../models/index.ts";

// On importe Zod (c'est comme joi)
// CF : https://zod.dev
import * as z from "zod";

export async function getLevels(req: Request, res: Response) {
    try {
        const levels:Array<object> = await prisma.level.findMany();
        res.status(200).json(levels);
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

export async function getLevelById(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const level:object | null = await prisma.level.findUnique({
            where: { id: Number(id) }
        });
        if (!level) {
            return res.status(404).json({ message: "Level not found" });
        }
        res.status(200).json(level);
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

export async function updateLevel(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const updatedLevel = await prisma.level.update({
            where: { id: Number(id) },
            data: { name }
        });

        res.status(200).json(updatedLevel);
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
}

export async function deleteLevel(req: Request, res: Response) {
    try {
        const { id } = req.params;

        await prisma.level.delete({
            where: { id: Number(id) }
        });

        res.status(204).send({message: "Level deleted successfully"});
    } catch (error) {
        console.error(error)
        res.status(500).json(error)
    }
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
        // { data } est l'équivalent de { data: data }
        const createdLevel = await prisma.level.create({ data })

        res.status(201).json(createdLevel)

    } catch (error: any) {

        if(error.code === "P2002") {
            res.status(409).json({error: "Level already exist on database"})
            return;
        }

        // Documentation : https://zod.dev/basics#handling-errors
        if(error instanceof z.ZodError) {
            if(error.issues[0].code === "invalid_type") {
                res.status(422).json({error: "You should use the required properties"})
                return
            }
        }

        // console.error(error)
        res.status(500).json(error)
    }

}

export async function updateLevel(req: Request, res: Response) {

    // On récupère le body
    const name:string = req.body.name

    // On récupère le paramètre id
    const id:number = Number(req.params.id)

    // On crée un Schéma Zod
        const Level = z.object({
            // On vérifie que le name est bien une string avec au minimum 1 caractère
            name: z.string().min(1)
        });

    // On vérifie que le body colle à ce Schema
    // { name } est l'équivalent de { name: name }
    const data:object = Level.parse({name});

    // On modifie la valeur du level
    // { data } est l'équivalent de { data: data }
    // { id } est l'équivalent de { id: id }
    const level = await prisma.level.update({
        where: {id},
        data
    })

    // On retourne le level modifier
    res.status(200).json(level)
}

export async function deleteLevel(req: Request, res: Response) {

    // On récupère le paramètre
    const id:number = Number(req.params.id)

    // On utilise prisma pour supprimer le level
    const level = await prisma.level.delete({
        where: {id}
    })

    // On retourne le level supprimé
    res.status(200).json(level)
}