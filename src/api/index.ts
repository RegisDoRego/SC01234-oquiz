import dotenv from "dotenv";
import {app} from "./src/app.ts";
import { config} from "./config.ts";

app.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
});