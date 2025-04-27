import { join } from "node:path";
import ffmpeg from "fluent-ffmpeg";
import { log } from "./log.js";
import { settings } from "./settings.js";

const { HOSTNAME, USERNAME, PASSWORD, OUT_DIR } = settings;

const uri = `rtsp://${USERNAME}:${PASSWORD}@${HOSTNAME}:554/stream1`;

export function getFfmpegCommand() {
  const outFile = join(OUT_DIR, getFilename());
  return ffmpeg(uri)
    .inputOptions("-rtsp_transport", "tcp")
    .outputOptions("-c", "copy")
    .output(outFile)
    .on("start", onStart)
    .on("error", onError);
}

function getFilename() {
  return `recording-${new Date()
    .toISOString()
    .slice(0, -1)
    .replace(/[^0-9]/g, "_")}.mkv`;
}

function onStart() {
  log("info", "🎬 Start recording");
}

function onError(err, stdout, stderr) {
  if (err.message === "ffmpeg was killed with signal SIGKILL") {
    log("info", "✅ Stopped");
  } else {
    log("error", `❌ Error ${err.message}`);
    log("error", stderr);
  }
}
