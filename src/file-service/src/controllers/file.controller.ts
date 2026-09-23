import { Request, Response } from "express";

import { formParser } from "../lib/upload.ts";

export async function upload(req: Request, res: Response) {

  // parser la requete avec le module formidable
  // --> lit le contenu de la requête ET enregistrer le(s) fichier(s) sur le disque dur

  // formParser analyse directementr le formulaire envoyé dans la requête et enregistre les fichiers uploadés
  // formeParser.parse retourne un tableau de deux éléments : 
  // fileds est un objett qui contient toutes les valeurs des champs classiques du formulaire
  // files est un objet qui contient les informations de chaque fichier uploadé.
  // les informations sont regroupées par input name (il est possible d'uploader plusieurs fichiers pour un input avec multiple : <input type="file" name="images" multiple> )
  // exemple, contenu de files : { input_1: [{...}, {...}], input_2: [{...}], }
  // les informations des fichiers uploadés sont stockée dans une interface PersistentFile
  const [fields, files] = await formParser.parse(req);

  // files est donc un peu contraignant à manipuler
  // on voudrait récupérer un tableau "plat" de tous les fichiers uploadé indépendamment de l'input name
  // résultat attendu [ {...}, {...}, {...} ]
  // --> un tableau de PersistentFile

  // Object.values --> crée un tableau à partir d'un objet en éliminant ses clés
  const filesToSave: Array<any> = Object.values(files)
    // flatmap rassemble un tableau de tableaux en un seul grand tableau
    // [ [...], [....], [..] ] ==> [ .......... ]
    .flatMap((group) => { // Formidable peut retourner des valeurs null à la place d'un tableau vide 
      return group ?? [] // si c'est le cas, on retourne un tableau vide
    });

  // TODO enregistrer filesToSave dans une BDD via un service dédié
  // TODO récupérer les informations retournées par la BDD puis les envoyer dans la réponse HTTP

  res.status(200).json(filesToSave);
}

export async function getFile(req: Request, res: Response) {

  res.status(200).send();
}