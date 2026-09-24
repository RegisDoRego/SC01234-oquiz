import { format } from "node:path";
import z from "zod";

// valider l'id d'une requête
export const IdSchema = z.strictObject({
  id: z.coerce.number().positive().int()
})


export const QuerySchema = z.object({
  // format attendu : <width>x<height>
  resize: z.string().regex(/^\d+(x\d+)?$/).transform((value) => {

    // découpe la string autour de "x" pour extraire width et height
    // tableau de string
    const stringValues = value.split('x');

    // transforme le tableau de string en tableau d'entier
    const [width, height] = stringValues.map(Number);
    return { width, height };
  }).optional(),

  quality: z.coerce.number().int().min(1).max(100).optional(),
  rotate: z.coerce.number().int().min(-360).max(360).optional(),
  blur: z.coerce.number().int().min(1).max(100).optional(),
  format: z.enum(['webp', 'avif', 'png', 'jpeg']).optional(),
  negate: z.enum(['true', 'false']).optional().transform((value) => {
    return value === 'true' // si value est égale à la string "true" --> return bool VRAI
  }),

  // format attendu : "#" suivi d'une couleur en hexa sur 3 ou 6 caractères
  tint: z.string().regex(/^#[0-9A-Fa-f]{3,6}$/).optional(),

  // crop: format attendu : <left>,<top>,<with>,<height>
  crop: z.string().regex(/^\d+,\d+,\d+,\d+$/).transform((value) => {
    // split découpe une string selon un petern, ici la virgule et retourne un tableau des strings découpé
    const stringValues = value.split(',');

    // map(Number) transforme le tableau de string en tableau d'entier 
    const [left, top, width, height] = stringValues.map(Number)
    return {
      left,
      top,
      width,
      height
    }
  }).optional(),
})
export type SharpQuery = z.infer<typeof QuerySchema>