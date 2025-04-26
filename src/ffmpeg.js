import ffmpeg from "fluent-ffmpeg";
import { resolve } from "node:path";
import { log } from "./log.js";
import { settings } from "./settings.js";

const { HOSTNAME, USERNAME, PASSWORD, OUT_DIR } = settings;

const uri = `rtsp://${USERNAME}:${PASSWORD}@${HOSTNAME}:554/stream1`;

export function getFfmpegCommand() {
	const outFile = resolve(OUT_DIR, `recording-${Date.now()}.mkv`);
	return ffmpeg(uri)
		.inputOptions("-rtsp_transport", "tcp")
		.outputOptions("-c", "copy")
		.output(outFile)
		.on("start", onStart)
		.on("error", onError);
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
