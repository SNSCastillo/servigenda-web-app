import { HttpClient } from "../core/client";
import type {
	HttpHeaders,
	HttpRequestConfig,
	HttpResponse,
	HttpTransport,
} from "../core/types";

function toSearchParams(params: unknown): URLSearchParams {
	const searchParams = new URLSearchParams();

	if (params == null) {
		return searchParams;
	}

	if (params instanceof URLSearchParams) {
		return params;
	}

	if (typeof params === "object") {
		for (const [key, value] of Object.entries(
			params as Record<string, unknown>,
		)) {
			if (value === undefined || value === null) {
				continue;
			}
			searchParams.append(key, String(value));
		}
	}

	return searchParams;
}

function toHeaders(headers?: HttpHeaders): Headers {
	const nextHeaders = new Headers();

	if (!headers) {
		return nextHeaders;
	}

	for (const [key, value] of Object.entries(headers)) {
		if (value === undefined || value === null) {
			continue;
		}

		const normalizedValue = Array.isArray(value)
			? value.join(",")
			: String(value);
		nextHeaders.set(key, normalizedValue);
	}

	return nextHeaders;
}

function buildUrl(
	baseUrl: string | undefined,
	url: string,
	params: unknown,
): string {
	const normalizedBaseUrl = baseUrl?.replace(/\/$/, "") ?? "";
	const base =
		normalizedBaseUrl && !url.startsWith("http") ? normalizedBaseUrl : "";
	const finalUrl = `${base}${url}`;
	const queryString = toSearchParams(params).toString();

	if (!queryString) {
		return finalUrl;
	}

	return finalUrl.includes("?")
		? `${finalUrl}&${queryString}`
		: `${finalUrl}?${queryString}`;
}

class FetchTransport implements HttpTransport {
	constructor(private readonly defaultInit: RequestInit = {}) {}

	async request<T>(config: HttpRequestConfig): Promise<HttpResponse<T>> {
		const url = buildUrl(config.baseURL, config.url, config.params);
		const isBodyAllowed =
			config.method !== "GET" &&
			config.method !== "HEAD" &&
			config.method !== "DELETE";

		const response = await fetch(url, {
			...this.defaultInit,
			method: config.method ?? "GET",
			headers: toHeaders(config.headers),
			credentials: config.withCredentials ? "include" : "same-origin",
			signal: config.signal,
			body:
				isBodyAllowed && config.data !== undefined
					? JSON.stringify(config.data)
					: undefined,
		});

		const responseHeaders = Object.fromEntries(response.headers.entries());
		const contentType = response.headers.get("content-type") ?? "";
		const data = contentType.includes("application/json")
			? ((await response.json()) as T)
			: ((await response.text()) as T);

		return {
			data,
			status: response.status,
			statusText: response.statusText,
			headers: responseHeaders,
			config,
		};
	}
}

export function createFetchApi(baseUrl?: string, init: RequestInit = {}) {
	return new HttpClient(new FetchTransport(init), {
		baseURL: baseUrl,
	});
}

export const fetchApi = createFetchApi(process.env.NEXT_PUBLIC_API_BASE_URL);

export default fetchApi;
