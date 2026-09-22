
// définition d'un document à insérer dans la BDD

import { ObjectId } from "mongodb"
import * as mongoDB from '../lib/mongodb.ts';
import { config } from '../../config.ts';

// définition de la structure des documents à insérer dans la BDD
// ici, pour faire simple, data qui est string
export interface LogDocument {
  _id?: ObjectId, // id MongoDB du document inséré dans la BDD
  data: string
}

export async function createLog(log: LogDocument): Promise<LogDocument> {

  const client = await mongoDB.connect();

  await client.db().collection(config.mongodbCollection).insertOne(log);

  // si l'insertion s'et bien passée, log._id contient l'id du document ajouté dans la BDD
  return log;
}

export async function getAllLogs(log: LogDocument) {

  const client = await mongoDB.connect();

  await client.db().collection(config.mongodbCollection).find({});

  return log;
}

export async function getLogById(req: Request, res: Response, log: LogDocument) {

  const id:string = req.params.id;

  const client = await mongoDB.connect();

  await client.db().collection(config.mongodbCollection).find({ _id: ObjectId(`${id}`) });

  return log;
}