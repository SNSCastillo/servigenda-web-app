"use client";

import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from ".";

/**
 * ThemeContextProvider component
 * @param param0 - The children to render within the provider
 * @returns The ThemeContext provider with the theme state
 */
export default function ThemeContextProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	// Inicialmente usar 'light' para que el marcado inicial coincida con el render del servidor.
	const [theme, setTheme] = useState<string>("light");

	useEffect(() => {
		if (theme === "dark") {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
		try {
			localStorage.setItem("theme", theme);
		} catch (e) {
			console.error("Error accessing localStorage:", e);
		}
	}, [theme]);

	useEffect(() => {
		const stored = localStorage.getItem("theme");
		if (stored) {
			setTheme(stored);
		}
	}, []);

	const values = useMemo(
		() => ({ theme: theme || "light", setTheme }),
		[theme],
	);

	return (
		<ThemeContext.Provider value={values}>{children}</ThemeContext.Provider>
	);
}
