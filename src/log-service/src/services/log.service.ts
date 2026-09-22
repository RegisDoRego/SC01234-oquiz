
// définition d'un document à insérer dans la BDD

import { Collection, Document, LEGAL_TCP_SOCKET_OPTIONS, ObjectId } from "mongodb";
import { config } from '../../config.ts';
import * as mongoDB from '../lib/mongodb.ts';
import * as logValidator from '../validators/log.validator.ts';
import { string } from "joi";


// définition de la structure des documents à insérer dans la BDD
// ici, pour faire simple, data qui est string
// LogDocuemnt hérite de Document (mongodb) --> donc LogDocument, c'est aussi un Document (mongo)
// LogDocument hérite également de logValidator.Log --> elle possède donc toutes les propriétés du type Log
export interface LogDocument extends Document, logValidator.Log {
  // _id?: ObjectId, // id MongoDB du document inséré dans la BDD --> inutile maintenant qu'on hérite de Document (mongodb)
  // data: string // vielle version
}


// définir le type de document stocké dans la BDD, ici des LogDocument
const client = await mongoDB.connect();
const collection: Collection<LogDocument> = client.db().collection(config.mongodbCollection);


export async function createLog(log: LogDocument): Promise<LogDocument> {

  // const client = await mongoDB.connect();
  // const result = await client.db().collection(config.mongodbCollection).insertOne(log);
  const result = await collection.insertOne(log);

  if (!result || !result.acknowledged) {
    throw new Error("Failed to save log");
  }

  // si l'insertion s'et bien passée, log._id contient l'id du document ajouté dans la BDD
  return log;
}


// argument de la fonction : id type string qui contient l'id du document à rechercher
// type de retour : 
//   1 Promise car la fonction est asynchrone (async)
//   dans la Promise --> 1 LogDocuemnt si un document est trouvé OU null si aucun document trouvé 
export async function getLogById(id: string): Promise<LogDocument | null> {

  // const client = await mongoDB.connect();

  // crée un nouveau ObjectId qui prend la valeur reçue en arguement (id)
  const searchId: ObjectId = new ObjectId(id);
  // recherche selon searchId
  const result = await collection.findOne({ _id: searchId })

  // FIXME inutile, car resul est déjà de type LogDocument OU null
  // if (!result) { 
  //   return null;
  // }

  return result;
}

// retourne tous les log de la BDD au format Array<LogDocument>
// le tableau retourné peut être vide
export async function getLogs(option): Promise<Array<LogDocument>> {
  const searchOption: logValidator.LogOptions = 

  // recherche dans la BDD tous les document, puis transforme le resultat en tableau
  // const result = await collection.find({}).toArray();
  // return result;
  return await collection.find({ option: searchOption }).toArray(); // même instructon en plus court
}

export async function createBatch(logs: LogDocument): Promise<LogDocument> {

  const result = await collection.insertOne(logs);

  if (!result || !result.acknowledged) {
    throw new Error("Failed to create batch");
  }

  return logs;
}