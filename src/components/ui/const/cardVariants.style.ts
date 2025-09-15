import { colorVariants } from "./colorsVariants.style";

export const cardVariants = {
    default: `${colorVariants.backgrounds.light} rounded-xl shadow-lg p-6 transition-transform duration-200 hover:scale-105`,
    primary: `${colorVariants.backgrounds.primary} rounded-xl shadow-lg p-6 transition-transform duration-200 hover:scale-105`,
    outlined: `bg-transparent dark:bg-dark-neutral border-2 ${colorVariants.borders.primary} rounded-xl p-6 transition-all duration-200 hover:shadow-lg`,
} as const;

export type CardVariant = keyof typeof cardVariants;