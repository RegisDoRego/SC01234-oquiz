import * as z from "zod";
import type { Request, Response } from "express";

export async function getAllLogs(req: Request, res: Response) {
  
    res.status(200).json({message: "Wassup!"});  

}

export async function getLog(req: Request, res: Response) {

      res.status(404).json({mssage: "Hey yo!"});

}