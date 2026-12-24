import { api } from "../clients/api.client.js";
import { config } from "../config/environment.js";
import type { AuthResponse, Credentials } from "../../Data/types/auth.types.js";

const defaultCredentials: Credentials = {
  username: config.username,
  password: config.password,
};

export const createToken = (credentials: Credentials = defaultCredentials) =>
  api.post<AuthResponse>("/auth", credentials);

export async function getToken(): Promise<string> {
  const response = await createToken();
  if (response.status !== 200 || !response.data.token) {
    throw new Error(
      `Could not get auth token: ${response.status} ${JSON.stringify(response.data)}`,
    );
  }
  return response.data.token;
}
