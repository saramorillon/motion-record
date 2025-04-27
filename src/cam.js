import { Cam } from "onvif";
import { settings } from "./settings.js";

const { HOSTNAME, USERNAME, PASSWORD } = settings;

export const cam = new Cam({
  hostname: HOSTNAME,
  port: 2020,
  username: USERNAME,
  password: PASSWORD,
  autoconnect: false,
});
