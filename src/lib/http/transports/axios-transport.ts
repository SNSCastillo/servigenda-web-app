import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
import { HttpClient } from "../core/client";
import {
	type ApiError,
	type HttpRequestConfig,
	type HttpResponse,
	type HttpTransport,
	isApiError as isHttpApiError,
} from "../core/types";

function normalizeHeaders(
	headers: Record<string, unknown> | undefined,
): Record<string, string> {
	if (!headers) {
		return {};
	}

	return Object.fromEntries(
		Object.entries(headers).map(([key, value]) => [
			key,
			Array.isArray(value)
				? value.join(",")
				: value === undefined || value === null
					? ""
					: String(value),
		]),
	) as Record<string, string>;
}

class AxiosTransport implements HttpTransport {
	constructor(private readonly client: AxiosInstance) {}

	async request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
		const response = await this.client.request<T>({
			url: config.url,
			method: config.method,
			params: config.params,
			headers: config.headers,
			data: config.data,
			withCredentials: config.withCredentials,
			baseURL: config.baseURL,
			signal: config.signal,
		} as AxiosRequestConfig);

		return {
			data: response.data,
			status: response.status,
			statusText: response.statusText,
			headers: normalizeHeaders(response.headers),
			config,
		};
	}
}

const axiosClient = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
	withCredentials: true,
});

export const api = new HttpClient(new AxiosTransport(axiosClient), {
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
	withCredentials: true,
});

export function isApiError(error: unknown): error is ApiError {
	return axios.isAxiosError(error) || isHttpApiError(error);
}

export default api;
