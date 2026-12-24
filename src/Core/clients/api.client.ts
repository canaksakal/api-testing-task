import axios, { type AxiosInstance } from "axios";
import { config } from "../config/environment.js";
import type {
  ApiClientOptions,
  ApiResponse,
  RequestConfig,
} from "../../Data/types/api.types.js";

export class ApiClient {
  readonly #http: AxiosInstance;

  constructor({ baseURL, timeout }: ApiClientOptions) {
    this.#http = axios.create({
      baseURL,
      timeout,
      headers: { Accept: "application/json" },
      validateStatus: () => true,
    });
  }

  get<T>(url: string, requestConfig?: RequestConfig): Promise<ApiResponse<T>> {
    return this.#http.get<T>(url, requestConfig);
  }

  post<T>(url: string, data?: unknown, requestConfig?: RequestConfig): Promise<ApiResponse<T>> {
    return this.#http.post<T>(url, data, requestConfig);
  }

  put<T>(url: string, data?: unknown, requestConfig?: RequestConfig): Promise<ApiResponse<T>> {
    return this.#http.put<T>(url, data, requestConfig);
  }

  delete<T>(url: string, requestConfig?: RequestConfig): Promise<ApiResponse<T>> {
    return this.#http.delete<T>(url, requestConfig);
  }
}

export const api = new ApiClient({
  baseURL: config.baseUrl,
  timeout: config.requestTimeout,
});