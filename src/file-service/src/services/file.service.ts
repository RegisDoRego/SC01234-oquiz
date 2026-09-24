import { File } from "../../generated/prisma/client.ts";
import { prisma } from "../models/index.ts";

export async function saveFiles(filesToSave: Array<any>): Promise<Array<File>> {
  // TODO enregistrer les données de fileToSaves dans la BDD
  // Pour faire ça, quel modèle prisma utiliser ? --> prisma.file
  // quelle fonction prisma utiliser ? --> createManyAndReturn

  // prisma attend des objets avec les propritété suivantes : 
  // size             Int
  // path             String
  // newFilename      String
  // originalFilename String
  // mimetype         String

  // seulement filesToSave fourni ces informations : 
  //   {
  //   _events: {},
  //   _eventsCount: 1,
  //   _maxListeners: undefined,
  //   lastModifiedDate: "2026-09-24T08:25:40.140Z",
  //   filepath: "/app/promos/kyoto/src/file-service/uploads/2026/9/24/79372ff8e151d88c38fa6efa97f42a3b.jpg",
  //   newFilename: "2026/9/24/79372ff8e151d88c38fa6efa97f42a3b.jpg",
  //   originalFilename: "panda.jpg",
  //   mimetype: "application/octet-stream",
  //   hashAlgorithm: false,
  //   size: 1343963,
  //   _writeStream: {},
  //   hash: null,
  // }

  // le jeu consiste à "traduire" fileToSave en tableau d'objet compréhenssibles par prisma
  // pour ça, on utilise la fonction map, pour parcourir tous les éléments présents dans fileToSave et 
  // créer un nouveau tableau pour prisma 

  const files = filesToSave.map((file) => {
    return {
      size: file.size ?? 0, // prend la valeur size de fileTosave, si undefine, prend la valeur 0
      path: file.filepath ?? "",
      newFilename: file.newFilename ?? "",
      originalFilename: file.originalFilename ?? "",
      mimetype: file.mimetype ?? "",
    }
  })

  const result: Array<File> = await prisma.file.createManyAndReturn({
    // enristre files --> le tableau qui contient uniquement les données à enregistrer dans la BDD
    data: files
  })

  return result;
}

