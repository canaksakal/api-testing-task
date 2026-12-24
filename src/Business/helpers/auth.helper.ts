import { login } from "../../Core/services/auth.service.js";

let cachedToken: string | undefined;

// Logs in on the first call only; later calls reuse the same token
export async function getToken(): Promise<string> {
    if (cachedToken) {
        return cachedToken;
    }

    const response = await login();
    if (response.status !== 200 || !response.data.token) {
        throw new Error(
            `Could not get auth token: ${response.status} ${JSON.stringify(response.data)}`,
        );
    }

    cachedToken = response.data.token;
    return cachedToken;
}