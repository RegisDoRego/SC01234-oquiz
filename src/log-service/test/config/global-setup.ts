import { after } from "node:test";
import * as libMongoDB from "../../src/lib/mongodb.ts";
import { config } from "../../config.ts";

// fonction appellée autimatiquement à la fin des tests
after(async () => {

  // supprimer la collection qui a servi aux tests
  // const mongoClient = await libMongoDB.connect();
  // await mongoClient.db().collection(config.mongodbCollection).drop();

  // ferme la connection à la BDD
  await libMongoDB.close();
})
