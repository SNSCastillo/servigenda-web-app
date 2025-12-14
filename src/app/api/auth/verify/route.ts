import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
	const token = request.headers.get("authorization")?.split(" ")[1];

	if (!token) {
		return NextResponse.json({ valid: false }, { status: 401 });
	}

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/verify`,
			{
				headers: { Authorization: `Bearer ${token}` },
			},
		);

		return NextResponse.json(
			{ valid: response.ok },
			{ status: response.status },
		);
	} catch (error) {
		console.warn("Verification error:", error);
		return NextResponse.json({ valid: false }, { status: 401 });
	}
}
