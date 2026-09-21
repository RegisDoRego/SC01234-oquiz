import "dotenv/config";
import { config }  from './config.ts';
import express from "express";
import { app } from "./app.ts"

console.log(config.mongodbUrl);

app.use(express.json());

// insérer un nouveau doc dans mongo

// const log: logService.LogDocument = {
//   data: "Hello world!"
// }

// const response = await logService.createLog(log);

// console.log(JSON.stringify(response));


app.listen(config.port, () => {

  console.log(`🚀 Server ready http://localhost:${config.port}`);
  
});