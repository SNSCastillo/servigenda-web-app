"use client";

import { useEffect } from "react";

function buildFingerprint(prefix: string, payload: Record<string, unknown>) {
	const candidate = [
		prefix,
		String(payload.message ?? "unknown"),
		String(payload.filename ?? "unknown"),
		String(payload.stack ?? ""),
	].join(":");

	return candidate
		.split("")
		.map((char) => char.charCodeAt(0).toString(16).padStart(2, "0"))
		.join("")
		.slice(0, 128);
}

export default function ClientErrorReporter() {
	useEffect(() => {
		const handleError = (event: ErrorEvent) => {
			const payload = {
				type: "client-error",
				message: event.message,
				filename: event.filename,
				lineno: event.lineno,
				colno: event.colno,
				stack: event.error?.stack ?? null,
				userAgent: navigator.userAgent,
				url: window.location.href,
				fingerprint: buildFingerprint("client-error", {
					message: event.message,
					filename: event.filename,
					stack: event.error?.stack ?? null,
				}),
			};

			void fetch("/api/report-error", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}).catch(() => {
				// no romper la app
			});
		};

		const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
			const reason = event.reason as
				| { stack?: string; message?: string }
				| string;
			const message =
				typeof reason === "string"
					? reason
					: (reason?.message ?? String(reason));
			const stack = typeof reason === "string" ? null : (reason?.stack ?? null);

			const payload = {
				type: "unhandled-rejection",
				message,
				stack,
				url: window.location.href,
				fingerprint: buildFingerprint("unhandled-rejection", {
					message,
					stack,
				}),
			};

			void fetch("/api/report-error", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			}).catch(() => {
				// no romper la app
			});
		};

		window.addEventListener("error", handleError);
		window.addEventListener("unhandledrejection", handleUnhandledRejection);

		return () => {
			window.removeEventListener("error", handleError);
			window.removeEventListener(
				"unhandledrejection",
				handleUnhandledRejection,
			);
		};
	}, []);

	return null;
}
