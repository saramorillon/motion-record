import { Cam } from "onvif";
import { getFfmpegCommand } from "./ffmpeg.js";
import { log } from "./log.js";
import { settings } from "./settings.js";

log("info", "🚀 App started");

const { HOSTNAME, USERNAME, PASSWORD, DURATION } = settings;

const cam = new Cam(
	{
		hostname: HOSTNAME,
		port: 2020,
		username: USERNAME,
		password: PASSWORD,
		autoconnect: true,
	},
	onConnect,
);

async function onConnect() {
	log("info", "🛜 Camera connected");

	let timeout;
	let command;

	cam.on("event", () => {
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
	});
}
