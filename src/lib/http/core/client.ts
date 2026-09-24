import {
	ApiError,
	type HttpRequestConfig,
	type HttpResponse,
	type HttpTransport,
	type RequestInterceptor,
	type ResponseInterceptor,
} from "./types";

export class HttpClient {
	private readonly transport: HttpTransport;
	private readonly defaults: Partial<HttpRequestConfig>;
	private readonly requestInterceptors: RequestInterceptor[] = [];
	private readonly responseInterceptors: Array<ResponseInterceptor<unknown>> =
		[];

	constructor(
		transport: HttpTransport,
		defaults: Partial<HttpRequestConfig> = {},
	) {
		this.transport = transport;
		this.defaults = defaults;
	}

	useRequest(interceptor: RequestInterceptor): this {
		this.requestInterceptors.push(interceptor);
		return this;
	}

	useResponse<T>(interceptor: ResponseInterceptor<T>): this {
		this.responseInterceptors.push(interceptor as ResponseInterceptor<unknown>);
		return this;
	}

	private async applyRequestInterceptors(
		config: HttpRequestConfig,
	): Promise<HttpRequestConfig> {
		const mergedDefaults = this.defaults ?? {};
		let nextConfig: HttpRequestConfig = { ...mergedDefaults, ...config };

		for (const interceptor of this.requestInterceptors) {
			nextConfig = await interceptor(nextConfig);
		}

		return nextConfig;
	}

	private async applyResponseInterceptors<T>(
		response: HttpResponse<T>,
	): Promise<HttpResponse<T>> {
		let nextResponse: HttpResponse<T> = response;

		for (const interceptor of this.responseInterceptors) {
			nextResponse = (await interceptor(nextResponse)) as HttpResponse<T>;
		}

		return nextResponse;
	}

	async request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
		try {
			const prepared = await this.applyRequestInterceptors(config);
			const response = await this.transport.request<T>(prepared);
			return await this.applyResponseInterceptors(response);
		} catch (error) {
			throw ApiError.from(error);
		}
	}

	get<T>(url: string, config: Omit<HttpRequestConfig, "url" | "method"> = {}) {
		return this.request<T>({ ...config, url, method: "GET" });
	}

	post<T>(
		url: string,
		data?: unknown,
		config: Omit<HttpRequestConfig, "url" | "method" | "data"> = {},
	) {
		return this.request<T>({ ...config, url, method: "POST", data });
	}

	put<T>(
		url: string,
		data?: unknown,
		config: Omit<HttpRequestConfig, "url" | "method" | "data"> = {},
	) {
		return this.request<T>({ ...config, url, method: "PUT", data });
	}

	patch<T>(
		url: string,
		data?: unknown,
		config: Omit<HttpRequestConfig, "url" | "method" | "data"> = {},
	) {
		return this.request<T>({ ...config, url, method: "PATCH", data });
	}

	delete<T>(
		url: string,
		config: Omit<HttpRequestConfig, "url" | "method"> = {},
	) {
		return this.request<T>({ ...config, url, method: "DELETE" });
	}
}
