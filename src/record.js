import { getFfmpegCommand } from "./ffmpeg.js";
import { settings } from "./settings.js";

const { RECORD_DURATION } = settings;

let timeout;
let command;

export function record() {
  if (command) {
    clearTimeout(timeout);
  } else {
    command = getFfmpegCommand();
    command.run();
  }

  timeout = setTimeout(() => {
    if (command) {
      command.ffmpegProc.stdin.write("q");
      command = undefined;
    }
  }, RECORD_DURATION);
}
