"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useThemeStore } from "@/lib/stores/utils/theme.store";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
	className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
	const { theme, setTheme } = useThemeStore();
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	const toggleTheme = () => {
		setTheme(theme === "light" ? "dark" : "light");
	};

	const resolvedTheme = isMounted ? theme : "light";

	return (
		<Button
			variant="naked"
			onClick={toggleTheme}
			className={cn(
				"relative h-12 w-12 overflow-hidden p-0 transition-colors duration-300",
				"text-muted-foreground",
				className,
			)}
			aria-label={`Cambiar a modo ${resolvedTheme === "light" ? "oscuro" : "claro"}`}
		>
			{/* Icono de Sol */}
			<svg
				className={cn(
					"absolute inset-0 m-auto h-6 w-6 transition-transform duration-300",
					"text-primary",
					{
						"rotate-90 scale-0": resolvedTheme === "dark",
						"rotate-0 scale-100": resolvedTheme === "light",
					},
				)}
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<title>Modo claro</title>
				<circle cx="12" cy="12" r="5" />
				<path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
			</svg>

			{/* Icono de Luna */}
			<svg
				className={cn(
					"absolute inset-0 m-auto h-6 w-6 transition-transform duration-300",
					"text-ring",
					{
						"-rotate-90 scale-0": resolvedTheme === "light",
						"rotate-0 scale-100": resolvedTheme === "dark",
					},
				)}
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<title>Modo oscuro</title>
				<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
			</svg>
		</Button>
	);
}
