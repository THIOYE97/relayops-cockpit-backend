import { env } from "./config/env.js";
import { app } from "./app.js";

app.listen(env.PORT, () => {
  console.log(`RelayOps Cockpit API -> port ${env.PORT} [${env.NODE_ENV}]`);
});