import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	const { refresh_token } = await request.json();

	if (!refresh_token) {
		return NextResponse.json({ error: "No refresh token" }, { status: 401 });
	}

	try {
		// Solicitar nuevo access token al backend
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/refresh`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ refresh_token }),
			},
		);

		if (response.ok) {
			const { access_token } = await response.json();
			return NextResponse.json({ access_token });
		}

		return NextResponse.json(
			{ error: "Invalid refresh token" },
			{ status: 401 },
		);
	} catch (error) {
		console.error("Refresh error:", error);
		return NextResponse.json({ error: "Refresh failed" }, { status: 500 });
	}
}
