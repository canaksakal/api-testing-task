import { api } from "../clients/api.client.js";
import { config } from "../config/environment.js";
import type { AuthResponse, Credentials } from "../../Data/types/auth.types.js";
import { HeadersHelper } from "../helpers/headers.helper.js";
import { ENDPOINTS } from "../config/endpoints.js";

const defaultCredentials: Credentials = {
  username: config.username,
  password: config.password,
};

export const login = (credentials: Credentials = defaultCredentials) =>
  api.post<AuthResponse>(ENDPOINTS.auth, credentials, {
    headers: HeadersHelper.withoutToken(),
  });