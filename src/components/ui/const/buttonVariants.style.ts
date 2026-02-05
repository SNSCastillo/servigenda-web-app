import { colorVariants } from "./colorsVariants.style";

/**
 * Variantes de botones siguiendo mejores prácticas UI/UX:
 * - NO usar scale en hover (causa layout shift)
 * - SÍ usar transitions de color/opacity (rendimiento óptimo)
 * - Mínimo 44x44px para touch targets
 * - Focus states visibles para accesibilidad
 * - Transiciones suaves (150-300ms)
 */

// Base común para todos los botones
const baseButton =
	"px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]";

export const buttonVariants = {
	// Botón principal - High contrast, acción primaria
	primary: `${baseButton} ${colorVariants.backgrounds.primary} ${colorVariants.texts.onPrimary} hover:opacity-90 focus:ring-primary shadow-md hover:shadow-lg`,

	// Botón secundario - Acento dorado premium
	secondary: `${baseButton} ${colorVariants.backgrounds.secondary} ${colorVariants.texts.onSecondary} hover:opacity-90 focus:ring-secondary shadow-md hover:shadow-lg`,

	// Botón de acento - Para destacar
	accent: `${baseButton} ${colorVariants.backgrounds.accent} text-white hover:opacity-90 focus:ring-accent shadow-md hover:shadow-lg`,

	// Botón outline - Menos prominente
	outline: `${baseButton} bg-transparent ${colorVariants.texts.primary} border-2 ${colorVariants.borders.primary} hover:${colorVariants.backgrounds.muted} focus:ring-primary`,

	// Botón ghost - Sutil, sin fondo
	ghost: `${baseButton} bg-transparent ${colorVariants.texts.primary} hover:${colorVariants.backgrounds.muted} focus:ring-slate-500`,

	// Botón de éxito - Confirmar acciones
	success: `${baseButton} ${colorVariants.backgrounds.success} text-white hover:opacity-90 focus:ring-emerald-600 shadow-md hover:shadow-lg`,

	// Botón de peligro - Acciones destructivas
	danger: `${baseButton} ${colorVariants.backgrounds.error} text-white hover:opacity-90 focus:ring-red-600 shadow-md hover:shadow-lg`,

	// Botón de advertencia
	warning: `${baseButton} ${colorVariants.backgrounds.warning} text-white hover:opacity-90 focus:ring-amber-600 shadow-md hover:shadow-lg`,

	// Botón de ícono/cerrar - Mínimo, solo ícono
	icon_close: `p-2 rounded-md transition-colors duration-200 cursor-pointer hover:${colorVariants.backgrounds.muted} focus:outline-none focus:ring-2 focus:ring-slate-500 min-h-[44px] min-w-[44px] flex items-center justify-center`,
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
