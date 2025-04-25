import ffmpeg from "fluent-ffmpeg";
import { resolve } from "node:path";
import { Cam } from "onvif/promises/index.js";

const hostname = process.env.HOSTNAME;
const username = process.env.USERNAME;
const password = process.env.PASSWORD;
const outDir = process.env.OUT_DIR;
const duration = Number(process.env.DURATION);

async function run() {
	const cam = new Cam({ hostname, port: 2020, username, password });
	await cam.connect();
	console.log("🛜 Camera connected");

	let timeout;
	let command = undefined;

	cam.on("event", () => {
		if (command) {
			clearTimeout(timeout);
		} else {
			const uri = `rtsp://${username}:${password}@${hostname}:554/stream1`;
			command = ffmpeg(uri)
				.inputOptions("-rtsp_transport", "tcp")
				.outputOptions("-c", "copy")
				.output(resolve(outDir, `recording-${Date.now()}.mkv`))
				.on("start", () => {
					console.log("🎬 Start recording");
				})
				.on("error", (err, stdout, stderr) => {
					if (err.message === "ffmpeg was killed with signal SIGKILL") {
						console.log("✅ Stopped");
					} else {
						console.error("❌ Error", err.message);
						console.error(stderr);
					}
				});
			command.run();
		}

		timeout = setTimeout(() => {
			if (command) {
				command.kill();
				command = undefined;
			}
		}, duration);
	});
}

void run();
