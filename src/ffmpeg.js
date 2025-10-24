import { join } from "node:path";
import ffmpeg from "fluent-ffmpeg";
import { log } from "./log.js";
import { settings } from "./settings.js";

const { CAMERA_PROTOCOL, CAMERA_HOSTNAME, CAMERA_USERNAME, CAMERA_PASSWORD, CAMERA_PORT, CAMERA_STREAM, RECORD_DIR } =
  settings;

const uri = `${CAMERA_PROTOCOL}://${CAMERA_USERNAME}:${CAMERA_PASSWORD}@${CAMERA_HOSTNAME}:${CAMERA_PORT}/${CAMERA_STREAM}`;

export function getFfmpegCommand() {
  const outFile = join(RECORD_DIR, getFilename());
  return ffmpeg(uri)
    .inputOptions("-rtsp_transport", "tcp")
    .outputOptions("-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart")
    .output(outFile)
    .on("start", onStart)
    .on("error", onError)
    .on("end", onEnd);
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

function onEnd() {
  log("info", "✅ Stopped");
}

function onError(err, stdout, stderr) {
  log("error", `❌ Error ${err.message}`);
  log("error", stderr);
}
