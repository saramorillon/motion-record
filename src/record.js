import { log } from "./log.js";

let timeout;
let command;

export function record() {
  log("info", "⚡ Event received");

  if (command) {
    clearTimeout(timeout);
  } else {
    command = getFfmpegCommand();
    command.run();
  }

  timeout = setTimeout(() => {
    if (command) {
      command.kill();
      command = undefined;
    }
  }, DURATION);
}
