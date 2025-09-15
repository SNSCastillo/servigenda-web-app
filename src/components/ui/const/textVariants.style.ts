import { colorVariants } from "./colorsVariants.style";

export const textVariants = {
    heading_dark: {
        h1: `text-4xl font-bold ${colorVariants.texts.primary} mb-4`,
        h2: `text-3xl font-bold ${colorVariants.texts.dark} mb-3`,
        h3: `text-2xl font-semibold ${colorVariants.texts.dark} mb-2`,
        h4: `text-xl font-semibold ${colorVariants.texts.dark} mb-2`,
    },
    body_dark: {
        large: `text-lg ${colorVariants.texts.dark} leading-relaxed`,
        medium: `text-base ${colorVariants.texts.dark} leading-relaxed`,
        small: `text-sm ${colorVariants.texts.dark} leading-relaxed`,
    },
    heading_light: {
        h1: `text-4xl font-bold ${colorVariants.texts.primary} mb-4`,
        h2: `text-3xl font-bold ${colorVariants.texts.white} mb-3`,
        h3: `text-2xl font-semibold ${colorVariants.texts.white} mb-2`,
        h4: `text-xl font-semibold ${colorVariants.texts.white} mb-2`,
    },
    body_light: {
        large: `text-lg ${colorVariants.texts.white} leading-relaxed`,
        medium: `text-base ${colorVariants.texts.white} leading-relaxed`,
        small: `text-sm ${colorVariants.texts.white} leading-relaxed`,
    },
    accent: {
        primary: `text-lg font-medium ${colorVariants.texts.primary}`,
        secondary: `text-lg font-medium ${colorVariants.texts.secondary}`,
    }
} as const;

export type TextVariantDark = keyof typeof textVariants.heading_dark | keyof typeof textVariants.body_dark;
export type TextVariantLight = keyof typeof textVariants.heading_light | keyof typeof textVariants.body_light;
