"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/lib/stores/utils/theme.store";

export default function ThemeProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const { theme, setTheme } = useThemeStore();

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
	}, [setTheme]);

	return <>{children}</>;
}
