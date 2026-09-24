import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const deduplicatedErrors = new Map<
	string,
	{ count: number; firstSeenAt: number; lastSentAt: number }
>();

export function resetErrorDeduper() {
	deduplicatedErrors.clear();
}

function getFingerprint(payload: Record<string, unknown>) {
	const parts = [
		String(payload.type ?? "unknown"),
		String(payload.message ?? "unknown"),
		String(payload.filename ?? "unknown"),
		String(payload.stack ?? "unknown"),
	].join(":");

	return Buffer.from(parts).toString("base64url");
}

export async function POST(request: Request) {
	try {
		const payload = (await request.json()) as Record<string, unknown>;
		const fingerprint = String(payload.fingerprint ?? getFingerprint(payload));
		const now = Date.now();
		const current = deduplicatedErrors.get(fingerprint);

		if (current && now - current.lastSentAt < RATE_LIMIT_WINDOW_MS) {
			current.count += 1;
			current.lastSentAt = now;
			return NextResponse.json({
				ok: true,
				deduplicated: true,
				count: current.count,
			});
		}

		deduplicatedErrors.set(fingerprint, {
			count: current ? current.count + 1 : 1,
			firstSeenAt: current?.firstSeenAt ?? now,
			lastSentAt: now,
		});

		const webhookUrl = process.env.SLACK_WEBHOOK_URL;
		if (!webhookUrl) {
			return NextResponse.json({ ok: true, deduplicated: false });
		}

		const message = String(payload.message ?? "Unknown client error");
		const summaryText =
			current && now - current.lastSentAt < RATE_LIMIT_WINDOW_MS
				? `Repeated ${current.count + 1} times in the last 5 minutes.`
				: "First occurrence in the current window.";

		await fetch(webhookUrl, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				text: "🚨 Frontend runtime error",
				attachments: [
					{
						color: "#d00000",
						title: "Client error detected",
						text: `${message}\n\n${summaryText}`,
						fields: [
							{
								title: "Type",
								value: String(payload.type ?? "unknown"),
								short: true,
							},
							{
								title: "URL",
								value: String(payload.url ?? "unknown"),
								short: true,
							},
							{ title: "Fingerprint", value: fingerprint, short: false },
							{
								title: "Stack",
								value: String(payload.stack ?? "n/a"),
								short: false,
							},
						],
					},
				],
			}),
		});

		return NextResponse.json({ ok: true, deduplicated: false });
	} catch {
		return NextResponse.json({ ok: false }, { status: 500 });
	}
}
