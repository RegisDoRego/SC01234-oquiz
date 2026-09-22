import process from "node:process";

export const config = {
  port: parseInt(process.env.PORT ?? "8181"),
  mongodbUrl: process.env.MONGODB_URL ?? "",
  mongodbCollection: process.env.MONGODB_COLLECTION ?? "",
};
