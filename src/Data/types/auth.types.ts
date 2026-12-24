export interface Credentials {
  username: string;
  password: string;
}

// The API answers 200 even for bad credentials, sending `reason` instead of `token`
export interface AuthResponse {
  token?: string;
  reason?: string;
}
