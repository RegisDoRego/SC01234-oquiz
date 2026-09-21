import "dotenv/config";
import { config }  from './config.ts';

import * as logService from './src/services/log.service.ts'

console.log(config.mongodbUrl);

// insérer un nouveau doc dans mongo

const log: logService.LogDocument = {
  data: "Hello world!"
}

const response = await logService.createLog(log);

console.log(JSON.stringify(response));

// TODO lancer express