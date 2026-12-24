import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { config } from "../config/environment.js";
import type {
  ApiResponse,
  HttpClient,
  HttpClientOptions,
  RequestConfig,
} from "../../Data/types/api.types.js";

// POST is left out on purpose: repeating it could create a second booking
const RETRYABLE_METHODS = ["get", "put"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class AxiosHttpClient implements HttpClient {
  readonly #axios: AxiosInstance;
  readonly #logHttp: boolean;
  readonly #maxRetries: number;
  readonly #retryDelayMs: number;

  constructor({
    baseURL,
    timeout,
    headers = {},
    logHttp = false,
    maxRetries = 1,
    retryDelayMs = 300,
  }: HttpClientOptions) {
    this.#axios = axios.create({
      baseURL,
      timeout,
      headers: { Accept: "application/json", ...headers },
      validateStatus: () => true,
    });
    this.#logHttp = logHttp;
    this.#maxRetries = maxRetries;
    this.#retryDelayMs = retryDelayMs;
    this.#registerInterceptors();
  }

  get<T>(url: string, requestConfig?: RequestConfig) {
    return this.#request<T>({ ...requestConfig, method: "get", url });
  }

  post<T>(url: string, data?: unknown, requestConfig?: RequestConfig) {
    return this.#request<T>({ ...requestConfig, method: "post", url, data });
  }

  put<T>(url: string, data?: unknown, requestConfig?: RequestConfig) {
    return this.#request<T>({ ...requestConfig, method: "put", url, data });
  }

  delete<T>(url: string, requestConfig?: RequestConfig) {
    return this.#request<T>({ ...requestConfig, method: "delete", url });
  }

  async #request<T>(requestConfig: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const canRetry = RETRYABLE_METHODS.includes(requestConfig.method ?? "");
    const retries = canRetry ? this.#maxRetries : 0;

    for (let attempt = 0; ; attempt++) {
      try {
        const { status, headers, data } = await this.#axios.request<T>(requestConfig);
        return { status, headers, data };
      } catch (error) {
        // Only network errors and timeouts land here, because validateStatus accepts every status
        if (attempt >= retries) throw error;
        await wait(this.#retryDelayMs);
      }
    }
  }

  #registerInterceptors(): void {
    if (!this.#logHttp) return;

    // Log only method, URL and status: headers and bodies contain the token and password
    this.#axios.interceptors.request.use((request) => {
      console.log(`--> ${request.method?.toUpperCase()} ${request.url}`);
      return request;
    });

    this.#axios.interceptors.response.use(
      (response) => {
        console.log(`<-- ${response.status} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.log(`<-- FAILED ${error.config?.url}: ${error.message}`);
        return Promise.reject(error);
      },
    );
  }
}

export const httpClient: HttpClient = new AxiosHttpClient({
  baseURL: config.baseUrl,
  timeout: config.requestTimeout,
  logHttp: config.logHttp,
});