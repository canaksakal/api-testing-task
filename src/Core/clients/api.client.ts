
import { httpClient } from "./http.client.js";
import type {
  ApiResponse,
  HttpClient,
  RequestConfig,
} from "../../Data/types/api.types.js";

export class ApiClient {
  readonly #http: HttpClient;

  constructor(http: HttpClient) {
    this.#http = http;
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

export const api = new ApiClient(httpClient);