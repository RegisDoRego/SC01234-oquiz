import { ObjectId } from "mongodb";
import { z } from "zod";

export const IdSchema = z.strictObject({
  // refine prend en arguement une fonction à appeler pour valider l'id
  // ici ObjectId.isValid est fourne par mongo pour vérifier le fomat d'un id
  id: z.string().min(1, "id doit être renseigné").refine(ObjectId.isValid, "id est invalide"),
})


// énumération de tous les niveaux possibles
export const Levels: z.ZodEnum = z.enum([
  "silly",
  "debug",
  "verbose",
  "http",
  "info",
  "warn",
  "error"
])
// un nouveau type appelé LogLvel déduit à partir du type de la const levels
// équivalent d'interface déduit "automatiquement" à partir d'une const
export type LogLevel = z.infer<typeof Levels>;


// object() --> supprime les autres propriétés non définies 
// looseObject --> accepte des proprités supplémentaires 
// strictObject() --> lance une erreur si propriétés supplémentaire est détectée 
export const LogSchema: z.ZodObject = z.looseObject({
  // propriétés obligatoires
  level: Levels,
  message: z.string().min(1, "message requis").max(10000, "message trop long"),
  service: z.string().min(1, "service requis").max(100, "service trop long"),
  // propriétés optionnelles avec valeurs par défaut
  environment: z.string().max(50).default("development"),
  timestamp: z.coerce.date().default(() => { return new Date() }), // recalcule la nouvelle date à chaque validate d'un input
  // propriétés optionnelles
  version: z.string().max(50).optional(),
  userId: z.string().max(100).optional(),
  requestId: z.string().max(100).optional(),
  sessionId: z.string().max(10).optional(),
  hostname: z.string().max(255).optional(),
  ip: z.string().optional(),
  userAgent: z.string().max(255).optional(),
  stackTrace: z.string().max(50000).optional(),
});
export type Log = z.infer<typeof LogSchema>; // export interface

export const BatchSchema = z.object({
  logs: z.array(LogSchema)
})

export type Logs = z.infer<typeof BatchSchema>;

export const Options: z.ZodEnum = z.enum([
  "service",
  "level",
  "environment",
  "userId",
  "requestId",
  "sessionId",
  "limit",
  "offset",
  "startDate",
  "endDate"
])

export type LogOptions = z.infer<typeof Options>;