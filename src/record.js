import { getFfmpegCommand } from "./ffmpeg.js";
import { log } from "./log.js";
import { settings } from "./settings.js";

const { RECORD_DURATION } = settings;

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
  }, RECORD_DURATION);
}
