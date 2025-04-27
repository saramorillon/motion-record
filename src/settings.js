import { cleanEnv, num, str } from "envalid";

export const settings = cleanEnv(process.env, {
  HOSTNAME: str(),
  USERNAME: str(),
  PASSWORD: str(),
  OUT_DIR: str(),
  DURATION: num(),
});
