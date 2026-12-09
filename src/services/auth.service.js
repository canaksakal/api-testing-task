import { api } from "../clients/api.client.js";
import { config } from "../config/environment.js";

const defaultCredentials = {
  username: config.username,
  password: config.password,
};

export const createToken = (credentials = defaultCredentials) =>
  api.post("/auth", credentials);

export async function getToken() {
  const response = await createToken();
  if (response.status !== 200 || !response.data.token) {
    throw new Error(
      `Could not get auth token: ${response.status} ${JSON.stringify(response.data)}`,
    );
  }
  return response.data.token;
}
