export interface ApiClientOptions {
    baseURL: string;
    timeout: number;
}

export interface RequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean>;
}

export interface ApiResponse<T> {
    status: number;
    headers: Record<string, unknown>;
    data: T;
}