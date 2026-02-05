import { colorVariants } from "./colorsVariants.style";

/**
 * Variantes de Cards siguiendo mejores prácticas UI/UX:
 * - NO usar scale en hover (causa layout shift)
 * - SÍ usar transitions de shadow/border (rendimiento óptimo)
 * - cursor-pointer en cards interactivas
 * - Transiciones suaves (200-300ms)
 */
export const cardVariants = {
	default: `bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl border border-slate-200 dark:border-slate-700 p-6 transition-all duration-200`,

	primary: `${colorVariants.backgrounds.primary} text-white rounded-xl shadow-md hover:shadow-xl p-6 transition-all duration-200`,

	outlined: `bg-transparent dark:bg-slate-900 border-2 ${colorVariants.borders.primary} hover:border-secondary rounded-xl p-6 transition-all duration-200 hover:shadow-md`,

	elevated: `bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl border border-slate-200 dark:border-slate-700 p-6 transition-all duration-300`,

	interactive: `bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl border border-slate-200 dark:border-slate-700 p-6 transition-all duration-200 cursor-pointer hover:border-secondary`,

	muted: `${colorVariants.backgrounds.muted} rounded-xl p-6 border border-slate-200 dark:border-slate-700 transition-all duration-200`,
} as const;

export type CardVariant = keyof typeof cardVariants;
