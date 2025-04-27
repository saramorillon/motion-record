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
      command.kill();
      command = undefined;
    }
  }, DURATION);
}
