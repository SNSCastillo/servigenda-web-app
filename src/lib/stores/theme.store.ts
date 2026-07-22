import { create } from "zustand";

const getInitialTheme = () => {
	if (typeof window === "undefined") return "light";

	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
};

interface ThemeStore {
	theme: string;
	setTheme: (theme: string) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
	theme: getInitialTheme(),
	setTheme: (theme) => set({ theme }),
}));
