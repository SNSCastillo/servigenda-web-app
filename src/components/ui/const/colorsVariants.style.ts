/**
 * Sistema de colores coherente para BarberApp
 * Diseñado para cumplir con WCAG 2.1 AA (contraste mínimo 4.5:1)
 * Paleta profesional: Negro, Dorado, Naranja quemado
 */
export const colorVariants = {
	// Fondos - Usando custom properties de globals.css
	backgrounds: {
		primary:
			"bg-primary hover:bg-primary-hover dark:bg-slate-800 dark:hover:bg-slate-700",
		secondary:
			"bg-secondary hover:bg-secondary-hover dark:bg-amber-700 dark:hover:bg-amber-600",
		accent:
			"bg-accent hover:bg-accent-hover dark:bg-orange-700 dark:hover:bg-orange-600",
		neutral:
			"bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700",
		white: "bg-white dark:bg-slate-900",
		success: "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500",
		warning: "bg-amber-600 hover:bg-amber-700 dark:bg-amber-500",
		error: "bg-red-600 hover:bg-red-700 dark:bg-red-500",
		info: "bg-sky-600 hover:bg-sky-700 dark:bg-sky-500",
		muted: "bg-slate-50 dark:bg-slate-800",
	},

	// Textos - Con contraste accesible garantizado
	texts: {
		primary: "text-slate-900 dark:text-slate-50",
		secondary: "text-slate-600 dark:text-slate-300",
		muted: "text-slate-500 dark:text-slate-400",
		accent: "text-accent dark:text-orange-500",
		white: "text-white",
		success: "text-emerald-600 dark:text-emerald-400",
		warning: "text-amber-600 dark:text-amber-400",
		error: "text-red-600 dark:text-red-400",
		info: "text-sky-600 dark:text-sky-400",
		onPrimary: "text-white dark:text-slate-900",
		onSecondary: "text-white",
	},

	// Bordes - Visibles en ambos modos
	borders: {
		primary: "border-slate-200 dark:border-slate-700",
		secondary: "border-slate-300 dark:border-slate-600",
		accent: "border-accent dark:border-orange-500",
		success: "border-emerald-600 dark:border-emerald-400",
		warning: "border-amber-600 dark:border-amber-400",
		error: "border-red-600 dark:border-red-400",
		info: "border-sky-600 dark:border-sky-400",
		muted: "border-slate-100 dark:border-slate-800",
	},
} as const;

export type ColorVariant = keyof typeof colorVariants;
