import { cleanEnv, num, str } from "envalid";

export const settings = cleanEnv(process.env, {
  CAMERA_HOSTNAME: str(),
  CAMERA_USERNAME: str(),
  CAMERA_PASSWORD: str(),
  RECORD_DIR: str(),
  RECORD_DURATION: num(),
});
