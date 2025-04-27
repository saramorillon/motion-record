import http from "node:http";
import { cam } from "./cam.js";
import { log } from "./log.js";
import { record } from "./record.js";
import { router } from "./router.js";

const server = http.createServer((req, res) => router.listen(req, res));

server.listen(3000, () => {
  console.log("🚀 Server started");
});

cam.connect(() => {
  log("info", "🛜 Camera connected");
});

cam.on("event", record);
