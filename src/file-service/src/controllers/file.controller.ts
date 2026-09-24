import { Request, Response } from "express";

import { formParser } from "../lib/upload.ts";
import PersistentFile from "formidable/PersistentFile.js";
import * as fileService from "../services/file.service.ts";
import * as fileValidator from '../validators/file.validator.ts'
import { prisma } from "../models/index.ts";
import { BadRequestError, NotFoundError } from "../lib/errors.ts";
import { existsSync } from "node:fs";
import sharp from "sharp";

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
  // filesToSave est un tableau de PersistentFile
  const filesToSave: Array<any> = Object.values(files)
    // flatmap rassemble un tableau de tableaux en un seul grand tableau
    // [ [...], [....], [..] ] ==> [ .......... ]
    .flatMap((group) => { // Formidable peut retourner des valeurs null à la place d'un tableau vide 
      return group ?? [] // si c'est le cas, on retourne un tableau vide
    });

  const result = await fileService.saveFiles(filesToSave);

  res.status(200).json(result);
}

export async function getFile(req: Request, res: Response) {

  // 1. récupérer et valider l'id du fichier passé en paramètre de la requête
  // parseAsync retourne un objet dans lequel se trouve l'id
  // on décompose l'objet retourné, pour récupérer directement id à l'intérieur
  const { id } = await fileValidator.IdSchema.parseAsync(req.params);

  const queries = await fileValidator.QuerySchema.parseAsync(req.query);

  // 2. interroger la BDD pour récupérer les infos du fichier demandé
  const file = await prisma.file.findUnique({
    where: { id }
  })

  // vérifie si les informations du fichiers existent dans la BDD
  if (!file) {
    throw new NotFoundError("File not found");
  }

  // vérifier si le fichier existe bien dans le dossier upload
  // existsSync vérfie si un fichier existe (système de fichier), 
  // elle prend en arguement le chemin du fichier à véifier et retourne un bool
  if (!existsSync(file.path)) {
    throw new Error("File not found on disk")
  }


  // Object.keys --> retourne un tableau avec toutes les clés de l'objet passé en paramètre
  // ici queries contient les query de la requete (exemple : ?resize=1024x1024) si queries n'a aucune clé, c'est que aucune query n'a été donné dans la resuête
  // donc pas de transformation de l'image, je retourne le fichier en l'état
  if (!file.mimetype.startsWith('image/') || Object.keys(queries).length === 0) {

    // 3. récupérer le fichier correspondant à l'id demandé (nouveau)
    // 4. renvoyer le fichier dans la réponse
    // sendFile prend en arguemnt le chemin du fichier à renvoyer et retourne une réponse
    res.sendFile(file.path)
  }

  // ici le fichier est bien une image ET des queries sont demandées pour transformer l'image

  // un objet sharp construit à partir du fichier
  const image = sharp(file.path);

  if (queries.resize) {
    image.resize(queries.resize.width, queries.resize.height);
  }

  if (queries.quality) {
    // découpe la string file.mimeType autour de "/" et récupère la partie de droite 
    const format = file.mimetype.split('/')[1]

    // vérifie que le format attendu est bien supporté par sharp
    if (format !== "jpeg" &&
      format !== "png" &&
      format !== "webp" &&
      format !== "avif"
    ) {
      throw new BadRequestError("Format d’image non pris en charge");
    }

    // conserve le format initial de l'image et réduis sa qualité
    image.toFormat(format, { quality: queries.quality });
  }

  if (queries.rotate) {
    image.rotate(queries.rotate);
  }

  if (queries.blur) {
    image.blur(queries.blur);
  }

  // change le format de l'image
  if (queries.format) {
    image.toFormat(queries.format);
  }

  if (queries.negate) {
    image.negate();
  }

  if (queries.tint) {
    image.tint(queries.tint);
  }

  if (queries.crop) {
    image.extract(queries.crop);
  }

  // transforme l'image sharp en un buffer prêt à être renvoyé
  const buffer = await image.toBuffer();

  res.setHeader('Content-Type', queries.format ? `image/${queries.format}` : file.mimetype);
  res.setHeader('Content-Length', buffer.length.toString());

  // envoie le buffer --> l'image transformée
  res.send(buffer);
}