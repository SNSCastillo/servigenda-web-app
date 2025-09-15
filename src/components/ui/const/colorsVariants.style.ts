
export const colorVariants = {
    // Fondos
    backgrounds: {
        primary: "bg-blue-900 dark:bg-blue-800",
        secondary: "bg-gray-600 dark:bg-gray-400",
        accent: "bg-orange-600 dark:bg-orange-500",
        neutral: "bg-transparent dark:bg-transparent",
        white: "bg-white dark:bg-dark",
        success: "bg-green-600 dark:bg-green-400",
        warning: "bg-orange-600 dark:bg-orange-400",
        error: "bg-red-700 dark:bg-red-500",
        info: "bg-blue-600 dark:bg-blue-400",
        dark: "bg-gray-800 dark:bg-gray-100",
        light: "bg-gray-100 dark:bg-gray-800",
    },

    // Textos
    texts: {
        primary: "text-blue-900 dark:text-blue-800",
        secondary: "text-gray-600 dark:text-gray-400",
        accent: "text-orange-700 dark:text-orange-500",
        //neutral: "text-white dark:text-dark",
        white: "text-white dark:text-dark",
        success: "text-green-600 dark:text-green-400",
        warning: "text-orange-600 dark:text-orange-400",
        error: "text-red-700 dark:text-red-500",
        info: "text-blue-600 dark:text-blue-400",
        dark: "text-gray-800 dark:text-gray-100",
        light: "text-gray-100 dark:text-gray-800",
    },

    // Bordes
    borders: {
        primary: "border-blue-900 dark:border-blue-800",
        secondary: "border-gray-600 dark:border-gray-400",
        accent: "border-orange-700 dark:border-orange-500",
        //neutral: "border-white dark:border-dark",
        success: "border-green-600 dark:border-green-400",
        warning: "border-orange-600 dark:border-orange-400",
        error: "border-red-700 dark:border-red-500",
        info: "border-blue-600 dark:border-blue-400",
        dark: "border-gray-800 dark:border-gray-100",
        light: "border-gray-100 dark:border-gray-800",
    }
} as const;

export type ColorVariant = keyof typeof colorVariants.backgrounds;
