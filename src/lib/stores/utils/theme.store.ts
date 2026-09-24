import { create } from "zustand";

const getInitialTheme = () => {
	return "dark";
};

interface ThemeStore {
	theme: string;
	setTheme: (theme: string) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
	theme: getInitialTheme(),
	setTheme: (theme) => set({ theme }),
}));
