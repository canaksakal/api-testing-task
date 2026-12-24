import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

interface Config {
  baseUrl: string;
  username: string;
  password: string;
  requestTimeout: number;
  logHttp: boolean;
}

const envFile = fileURLToPath(new URL("../../../.env", import.meta.url));
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const { BASE_URL, API_USERNAME, API_PASSWORD, REQUEST_TIMEOUT, LOG_HTTP } = process.env;

if (!BASE_URL || !API_USERNAME || !API_PASSWORD) {
  const missing = Object.entries({ BASE_URL, API_USERNAME, API_PASSWORD })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  throw new Error(
    `Missing required environment variables: ${missing.join(", ")}. ` +
    "Copy .env.example to .env and fill them in.",
  );
}

export const config: Config = {
  baseUrl: BASE_URL,
  username: API_USERNAME,
  password: API_PASSWORD,
  logHttp: LOG_HTTP === "true",
  requestTimeout: Number(REQUEST_TIMEOUT) || 10000,
};
