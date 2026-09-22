
// définition d'un document à insérer dans la BDD

import { Collection, Document, ObjectId } from "mongodb";
import { config } from '../../config.ts';
import * as mongoDB from '../lib/mongodb.ts';


// définition de la structure des documents à insérer dans la BDD
// ici, pour faire simple, data qui est string
// LogDocuemnt hérite de Document (mongodb) --> donc LogDocument, c'est aussi un Document (mongo)
export interface LogDocument extends Document {
  // _id?: ObjectId, // id MongoDB du document inséré dans la BDD --> plus besoin une fois qu'on a hérité de Document
  data: string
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

  const client = await mongoDB.connect();

  // crée un nouveau ObjectId qui prend la valeur reçue en arguement (id)
  const searchId: ObjectId = new ObjectId(id);
  // recherche selon searchId
  const result = await collection.findOne({ _id: searchId })

  if (!result) { // FIXME un peu inutile finallemnt, car resul est déjà de type LogDocument OU null
    return null;
  }

  return result;
}