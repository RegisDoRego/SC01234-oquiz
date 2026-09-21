import process from "node:process";

export const config = {
  mongodbUrl: process.env.MONGODB_URL ?? "",
  mongodbCollection: process.env.MONGODB_COLLECTION ?? "",
};
