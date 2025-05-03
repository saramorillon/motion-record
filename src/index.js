import { cam } from "./cam.js";
import { log } from "./log.js";
import { record } from "./record.js";

cam.connect(() => {
  log("info", "🛜 Camera connected");
});

cam.on("event", record);
