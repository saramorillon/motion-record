import ffmpeg from "fluent-ffmpeg";
import { join } from "node:path";
import { log } from "./log.js";
import { settings } from "./settings.js";

const { CAMERA_HOSTNAME, CAMERA_USERNAME, CAMERA_PASSWORD, RECORD_DIR } = settings;

const uri = `rtsp://${CAMERA_USERNAME}:${CAMERA_PASSWORD}@${CAMERA_HOSTNAME}:554/stream1`;

export function getFfmpegCommand() {
  const outFile = join(RECORD_DIR, getFilename());
  return ffmpeg(uri)
    .inputOptions("-rtsp_transport", "tcp")
    .outputOptions("-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart")
    .output(outFile)
    .on("start", onStart)
    .on("error", onError);
}

function getFilename() {
  return `recording-${new Date()
    .toISOString()
    .slice(0, -1)
    .replace(/[^0-9]/g, "_")}.mp4`;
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
