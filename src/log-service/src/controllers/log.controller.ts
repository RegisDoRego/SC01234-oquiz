import { Request, Response } from "express";
import * as logValidator from '../validators/log.validator.ts';
import * as logService from '../services/log.service.ts';
import { NotFoundError } from "../lib/errors.ts";



export async function createLog(req: Request, res: Response) {

  // 1. récupérer le body de la requête et le valider (avec zod)
  const log: logValidator.Log = await logValidator.LogSchema.parseAsync(req.body);

  // 2. appeler le log service et sa fonction createLog 
  const result = await logService.createLog(log);

  // 3. retourner un résultat
  res.status(200).json(result);
}



export async function getLogs(req: Request, res: Response) {
  
  const result = await logService.getLogs(req.params.option);
  
  res.status(200).json(result);
}


export async function getLogById(req: Request, res: Response) {
  
  console.log("CONTROLLER GET LOG BY ID");

  // 1. récupérer et valider l'id dans les params de la requete
  const params = await logValidator.IdSchema.parseAsync(req.params);
  
  // 2. chercher le log 
  // result contient un LogDocument OU null
  const result = await logService.getLogById(params.id);
  
  // 3. renvoyer la réponse ou 404 si rien trouvé
  if(!result) {
    throw new NotFoundError("Document non trouvé");
  }

  res.status(200).json(result);
}

export async function createBatch(req: Request, res: Response) {

  // 1. récupérer le body de la requête et le valider (avec zod)
  const logs: logValidator.Logs = await logValidator.BatchSchema.parseAsync(req.body);

  // 2. appeler le log service et sa fonction createLog 
  const result = await logService.createBatch(logs);

  // 3. retourner un résultat
  res.status(200).json(result);
}
