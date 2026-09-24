import type { Instrumentation } from "next";

function getStatusCode(value: unknown): number | undefined {
	if (typeof value !== "object" || value === null) {
		return undefined;
	}

	const statusCode = (value as { statusCode?: number }).statusCode;
	return typeof statusCode === "number" ? statusCode : undefined;
}

function isCriticalRequestError(
	err: unknown,
	context: Record<string, unknown> | undefined,
): boolean {
	const statusCode =
		getStatusCode(err) ??
		getStatusCode(context) ??
		getStatusCode((context as { error?: unknown })?.error) ??
		undefined;

	if (typeof statusCode === "number") {
		return statusCode >= 500;
	}

	if (typeof err === "object" && err !== null && "digest" in err) {
		return true;
	}

	return err instanceof Error;
}

function safeSerialize(value: unknown): string {
	if (typeof value === "string") {
		return value;
	}

	try {
		return JSON.stringify(value, null, 2);
	} catch {
		return String(value);
	}
}

export const onRequestError: Instrumentation.onRequestError = async (
	err,
	request,
	context,
) => {
	const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
	if (!slackWebhookUrl) {
		console.log(
			"Veamos si reconoce el url de slack",
			process.env.SLACK_WEBHOOK_URL,
		);
		if (process.env.NODE_ENV !== "production") {
			console.warn("SLACK_WEBHOOK_URL is not defined; skipping Slack alert");
		}
		return;
	}

	if (
		!isCriticalRequestError(err, context as Record<string, unknown> | undefined)
	) {
		return;
	}

	const requestInfo =
		typeof request === "object" && request !== null ? request : undefined;
	const url =
		typeof requestInfo === "object" && requestInfo && "url" in requestInfo
			? String((requestInfo as { url?: string }).url)
			: "unknown";
	const method =
		typeof requestInfo === "object" && requestInfo && "method" in requestInfo
			? String((requestInfo as { method?: string }).method)
			: "unknown";
	const message = err instanceof Error ? err.message : String(err);
	const digest =
		typeof err === "object" && err !== null && "digest" in err
			? String((err as { digest?: string }).digest)
			: undefined;
	const statusCode =
		getStatusCode(err) ??
		getStatusCode(context) ??
		getStatusCode((context as { error?: unknown })?.error) ??
		undefined;

	const payload = {
		text: "🚨 Critical Next.js request error detected",
		attachments: [
			{
				color: "#d00000",
				title: `Request failed: ${method.toUpperCase()} ${url}`,
				text: message,
				fields: [
					{
						title: "Status code",
						value: String(statusCode ?? "unknown"),
						short: true,
					},
					{ title: "Digest", value: digest ?? "n/a", short: true },
					{ title: "Request", value: safeSerialize(request), short: false },
					{ title: "Context", value: safeSerialize(context), short: false },
				],
			},
		],
	};

	try {
		const response = await fetch(slackWebhookUrl, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
		});

		if (!response.ok) {
			console.error(
				"Failed to send critical error alert to Slack",
				response.status,
				response.statusText,
			);
		}
	} catch (sendError) {
		console.error("Slack notification failed", sendError);
	}
};
