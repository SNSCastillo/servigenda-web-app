import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST, resetErrorDeduper } from "./route";

describe("report-error route", () => {
	beforeEach(() => {
		resetErrorDeduper();
		process.env.SLACK_WEBHOOK_URL = "https://hooks.slack.com/services/test";
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue({ ok: true, status: 200, statusText: "OK" }),
		);
	});

	afterEach(() => {
		resetErrorDeduper();
		vi.unstubAllGlobals();
		vi.restoreAllMocks();
	});

	it("deduplicates the same frontend error within the rate-limit window", async () => {
		const requestBody = {
			type: "client-error",
			message: "clint is not defined",
			filename: "src/app/[locale]/(secure)/clients/page.tsx",
			stack: "ReferenceError: clint is not defined",
			url: "http://localhost:3000/es/clients",
			fingerprint: "client-error:clint-is-not-defined",
		};

		const firstRequest = new Request("http://localhost/api/report-error", {
			method: "POST",
			body: JSON.stringify(requestBody),
			headers: { "Content-Type": "application/json" },
		});

		const secondRequest = new Request("http://localhost/api/report-error", {
			method: "POST",
			body: JSON.stringify(requestBody),
			headers: { "Content-Type": "application/json" },
		});

		const firstResponse = await POST(firstRequest);
		const secondResponse = await POST(secondRequest);

		expect(global.fetch).toHaveBeenCalledTimes(1);
		await expect(firstResponse.json()).resolves.toMatchObject({
			ok: true,
			deduplicated: false,
		});
		await expect(secondResponse.json()).resolves.toMatchObject({
			ok: true,
			deduplicated: true,
			count: 2,
		});
	});
});
