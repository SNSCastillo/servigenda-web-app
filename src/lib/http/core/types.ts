export type HttpMethod =
	| "GET"
	| "POST"
	| "PUT"
	| "PATCH"
	| "DELETE"
	| "HEAD"
	| "OPTIONS";

export type HttpHeaderValue = string | number | boolean | string[] | undefined;
export type HttpHeaders = Partial<Record<string, HttpHeaderValue>>;

export type HttpRequestConfig = {
	url: string;
	method?: HttpMethod;
	params?: unknown;
	headers?: HttpHeaders;
	data?: unknown;
	withCredentials?: boolean;
	baseURL?: string;
	signal?: AbortSignal;
};

export type HttpResponse<T> = {
	data: T;
	status: number;
	statusText: string;
	headers: HttpHeaders;
	config: HttpRequestConfig;
};

export type HttpTransport = {
	request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>>;
};

export type RequestInterceptor = (
	config: HttpRequestConfig,
) => HttpRequestConfig | Promise<HttpRequestConfig>;

export type ResponseInterceptor<T = unknown> = (
	response: HttpResponse<T>,
) => HttpResponse<T> | Promise<HttpResponse<T>>;

export class ApiError extends Error {
	readonly isHttpError = true;
	readonly status?: number;
	readonly response?: {
		status?: number;
		data?: unknown;
		headers?: HttpHeaders;
	};
	readonly data?: unknown;

	constructor(
		message: string,
		status?: number,
		data?: unknown,
		headers?: HttpHeaders,
	) {
		super(message);
		this.name = "ApiError";
		this.status = status;
		this.data = data;
		this.response = { status, data, headers };
	}

	static from(error: unknown): ApiError {
		if (error instanceof ApiError) {
			return error;
		}

		if (typeof error === "object" && error !== null) {
			const candidate = error as {
				message?: string;
				status?: number;
				response?: { status?: number; data?: unknown; headers?: HttpHeaders };
				data?: unknown;
			};

			return new ApiError(
				candidate.message ?? "Request failed",
				candidate.status ?? candidate.response?.status,
				candidate.data ?? candidate.response?.data,
				candidate.response?.headers,
			);
		}

		return new ApiError(String(error ?? "Request failed"));
	}
}

export function isApiError(error: unknown): error is ApiError {
	return (
		error instanceof ApiError ||
		Boolean(
			error &&
				typeof error === "object" &&
				"isHttpError" in error &&
				(error as { isHttpError?: boolean }).isHttpError === true,
		)
	);
}
