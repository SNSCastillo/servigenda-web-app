// ✅ CONFIGURACIÓN DE ESTILOS REUTILIZABLES
// 📝 ESTE ARCHIVO ES OPCIONAL PERO MUY ÚTIL

// 🤔 ¿CUÁNDO NECESITAS STYLES.TS?
// ✅ SI quieres: <Button variant="primary">Reservar</Button>
// ❌ SI prefieres: <button className="bg-primary text-white px-4 py-2...">

// 🎯 VENTAJAS DE USAR STYLES.TS:
// 1. Consistencia: Todos los botones se ven iguales
// 2. Menos código: Una palabra vs muchas clases
// 3. Mantenimiento: Cambias en un lugar, se aplica en todos lados
// 4. Escalabilidad: Fácil agregar nuevos estilos

// 🎨 VARIANTES DE COLORES
export const colorVariants = {
    // Fondos
    backgrounds: {
        primary: "bg-primary",
        secondary: "bg-secondary",
        accent: "bg-accent",
        neutral: "bg-neutral",
        white: "bg-base-100",
        success: "bg-success",
        warning: "bg-warning",
        error: "bg-error",
        info: "bg-info",
    },

    // Textos
    texts: {
        primary: "text-primary",
        secondary: "text-secondary",
        accent: "text-accent",
        neutral: "text-neutral",
        white: "text-base-100",
        success: "text-success",
        warning: "text-warning",
        error: "text-error",
        info: "text-info",
        dark: "text-gray-900",
        light: "text-gray-100",
    },

    // Bordes
    borders: {
        primary: "border-primary",
        secondary: "border-secondary",
        accent: "border-accent",
        neutral: "border-neutral",
        success: "border-success",
        warning: "border-warning",
        error: "border-error",
        info: "border-info",
    }
} as const;

// 🔘 VARIANTES DE BOTONES PRE-CONFIGURADAS
export const buttonVariants = {
    // Botón principal de la barbería
    primary: `${colorVariants.backgrounds.primary} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón secundario
    secondary: `${colorVariants.backgrounds.secondary} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón de acento (para destacar)
    accent: `${colorVariants.backgrounds.accent} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 hover:scale-105 shadow-md`,

    // Botón outline
    outline: `border-2 ${colorVariants.borders.primary} ${colorVariants.texts.primary} bg-transparent px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:${colorVariants.backgrounds.primary} hover:${colorVariants.texts.white}`,

    // Botón de éxito (confirmar cita, etc.)
    success: `${colorVariants.backgrounds.success} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 shadow-md`,

    // Botón de peligro (cancelar, eliminar)
    danger: `${colorVariants.backgrounds.error} ${colorVariants.texts.white} px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:opacity-90 shadow-md`,

    // Botón fantasma (sin fondo)
    ghost: `${colorVariants.texts.primary} bg-transparent px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:${colorVariants.backgrounds.neutral}`,
} as const;

// 📱 VARIANTES DE TARJETAS
export const cardVariants = {
    default: `${colorVariants.backgrounds.white} rounded-xl shadow-lg border border-gray-200 p-6 transition-transform duration-200 hover:scale-105`,
    primary: `${colorVariants.backgrounds.primary} ${colorVariants.texts.white} rounded-xl shadow-lg p-6 transition-transform duration-200 hover:scale-105`,
    outlined: `bg-transparent border-2 ${colorVariants.borders.primary} rounded-xl p-6 transition-all duration-200 hover:shadow-lg`,
} as const;

// 📝 VARIANTES DE TEXTO
export const textVariants = {
    heading: {
        h1: `text-4xl font-bold ${colorVariants.texts.dark} mb-4`,
        h2: `text-3xl font-bold ${colorVariants.texts.dark} mb-3`,
        h3: `text-2xl font-semibold ${colorVariants.texts.dark} mb-2`,
        h4: `text-xl font-semibold ${colorVariants.texts.dark} mb-2`,
    },
    body: {
        large: `text-lg ${colorVariants.texts.dark} leading-relaxed`,
        medium: `text-base ${colorVariants.texts.dark} leading-relaxed`,
        small: `text-sm ${colorVariants.texts.dark} leading-relaxed`,
    },
    accent: {
        primary: `text-lg font-medium ${colorVariants.texts.primary}`,
        secondary: `text-lg font-medium ${colorVariants.texts.secondary}`,
    }
} as const;

// 🎯 TIPOS PARA TYPESCRIPT (autocompletado)
export type ButtonVariant = keyof typeof buttonVariants;
export type CardVariant = keyof typeof cardVariants;
export type ColorVariant = keyof typeof colorVariants.backgrounds;
export type TextVariant = keyof typeof textVariants.heading | keyof typeof textVariants.body;
