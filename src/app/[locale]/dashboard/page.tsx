"use client";

import Cookies from "js-cookie";
import { Fragment } from "react";
import { logout } from "@/lib/auth";

async function cerrar() {
	try {
		await logout();
		Cookies.remove("access_token");
		Cookies.remove("refresh_token");
		localStorage.removeItem("access_token");
		localStorage.removeItem("refresh_token");
		window.location.href = "/";
	} catch (error) {
		console.error("Error during logout:", error);
	}
}

export default function Dashboard() {
	return (
		<Fragment>
			<h1>Dashboard Page</h1>
			<button type="button" onClick={cerrar}>
				Cerrar sesión
			</button>
		</Fragment>
	);
}
