
export interface RequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean>;
}

export interface ApiResponse<T> {
    status: number;
    headers: Record<string, unknown>;
    data: T;
}
export interface HttpClientOptions {
    baseURL: string;
    timeout: number;
    headers?: Record<string, string>;
    logHttp?: boolean;
    maxRetries?: number;
    retryDelayMs?: number;
}

export interface HttpClient {
    get<T>(url: string, requestConfig?: RequestConfig): Promise<ApiResponse<T>>;
    post<T>(url: string, data?: unknown, requestConfig?: RequestConfig): Promise<ApiResponse<T>>;
    put<T>(url: string, data?: unknown, requestConfig?: RequestConfig): Promise<ApiResponse<T>>;
    delete<T>(url: string, requestConfig?: RequestConfig): Promise<ApiResponse<T>>;
}