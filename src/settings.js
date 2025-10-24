import { cleanEnv, num, str } from "envalid";

export const settings = cleanEnv(process.env, {
  CAMERA_PROTOCOL: str(),
  CAMERA_HOSTNAME: str(),
  CAMERA_USERNAME: str(),
  CAMERA_PASSWORD: str(),
  CAMERA_PORT: num(),
  CAMERA_STREAM: str(),
  RECORD_DIR: str(),
  RECORD_DURATION: num(),
});
