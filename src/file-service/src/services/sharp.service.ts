import sharp from "sharp";
import { File } from "../../generated/prisma/client.ts";
import * as fileValidator from '../validators/file.validator.ts';
import { BadRequestError } from "../lib/errors.ts";

export async function transform(file: File, queries: fileValidator.SharpQuery): Promise<Buffer<ArrayBuffer>> {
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

  return buffer;
}