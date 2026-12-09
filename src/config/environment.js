import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const envFile = fileURLToPath(new URL("../../.env", import.meta.url));
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const required = ["BASE_URL", "API_USERNAME", "API_PASSWORD"];
const missing = required.filter((name) => !process.env[name]);
if (missing.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missing.join(", ")}. ` +
      "Copy .env.example to .env and fill them in.",
  );
}

export const config = {
  baseUrl: process.env.BASE_URL,
  username: process.env.API_USERNAME,
  password: process.env.API_PASSWORD,
  requestTimeout: Number(process.env.REQUEST_TIMEOUT) || 10000,
};
