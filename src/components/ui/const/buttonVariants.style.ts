import { colorVariants } from "./colorsVariants.style";

// Solo pasaremos color de fondo, estilos de texto se pasaran por separado si es necesario
export const buttonVariants = {
	// Botón principal de la barbería
	primary: `${colorVariants.backgrounds.primary} px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90 cursor-pointer hover:scale-105 shadow-md`,

	// Botón secundario
	secondary: `${colorVariants.backgrounds.secondary} px-4 py-2 rounded-full font-medium transition-all duration-200 hover:opacity-90 cursor-pointer hover:scale-105 shadow-md`,

	// Botón de acento (para destacar)
	accent: `${colorVariants.backgrounds.accent} px-4 py-2 rounded-full font-medium transition-all duration-200 hover:opacity-90 cursor-pointer hover:scale-105 shadow-md`,

	// Botón outline
	outline: `border-1 ${colorVariants.borders.primary} bg-transparent px-4 py-2 rounded-full font-medium transition-all duration-200 hover:${colorVariants.backgrounds.primary} hover:scale-105 cursor-pointer`,

	// Botón de éxito (confirmar cita, etc.)
	success: `${colorVariants.backgrounds.success} px-4 py-2 rounded-full font-medium transition-all duration-200 hover:opacity-90 shadow-md`,

	// Botón de peligro (cancelar, eliminar)
	danger: `${colorVariants.backgrounds.error} px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90 shadow-md`,

	// Botón fantasma (sin fondo)
	ghost: `${colorVariants.texts.primary} bg-transparent px-4 py-2 rounded-full transition-all duration-200 hover:${colorVariants.backgrounds.neutral}`,

	icon_close: `bg-transparent p-1 rounded-md transition-all duration-200 hover:${colorVariants.backgrounds.neutral}`,
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
