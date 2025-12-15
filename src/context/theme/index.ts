"use client";
import { createContext, useContext } from "react";

type ThemeContextValue = {
	theme: string;
	setTheme: (theme: string) => void;
};

export const ThemeContext = createContext<ThemeContextValue>({
	theme: "light",
	setTheme: () => {
		throw new Error("ThemeContext used outside provider");
	},
});

export function useThemeContext() {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error(
			"useThemeContext must be used within a ThemeContextProvider",
		);
	}
	return context;
}
