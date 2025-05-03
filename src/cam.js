import { Cam } from "onvif/promises/index.js";
import { settings } from "./settings.js";

const { CAMERA_HOSTNAME, CAMERA_USERNAME, CAMERA_PASSWORD } = settings;

export const cam = new Cam({
  hostname: CAMERA_HOSTNAME,
  port: 2020,
  username: CAMERA_USERNAME,
  password: CAMERA_PASSWORD,
  autoconnect: false,
});
