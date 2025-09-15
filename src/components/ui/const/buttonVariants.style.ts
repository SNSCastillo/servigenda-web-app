import { colorVariants } from "./colorsVariants.style";

export const buttonVariants = {
    // Botón principal de la barbería
    primary: `${colorVariants.backgrounds.primary} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón secundario
    secondary: `${colorVariants.backgrounds.secondary} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón de acento (para destacar)
    accent: `${colorVariants.backgrounds.accent} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón outline
    outline: `border-2 ${colorVariants.borders.primary} ${colorVariants.texts.dark} bg-transparent px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:${colorVariants.backgrounds.primary} hover:${colorVariants.texts.white}`,

    // Botón de éxito (confirmar cita, etc.)
    success: `${colorVariants.backgrounds.success} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 shadow-md`,

    // Botón de peligro (cancelar, eliminar)
    danger: `${colorVariants.backgrounds.error} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 shadow-md`,

    // Botón fantasma (sin fondo)
    ghost: `${colorVariants.texts.primary} bg-transparent px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:${colorVariants.backgrounds.neutral}`,
} as const;

export type ButtonVariant = keyof typeof buttonVariants;
