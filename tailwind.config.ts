// ✅ Type de TypeScript para Tailwind
import type { Config } from "tailwindcss";
import { colors as customColors } from "./src/constant/colors";

export default {
    // ✅ NECESARIO: Le dice a Tailwind dónde buscar las clases CSS que usas
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",    // Para páginas (si usas Pages Router)
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}", // Para componentes reutilizables
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",     // Para App Router (tu caso actual)
    ],

    theme: {
        // ✅ RECOMENDADO: 'extend' mantiene los colores por defecto de Tailwind + agrega los tuyos
        extend: {
            colors: {
                // ✅ PERFECTO: Ahora puedes usar bg-primary, text-primary, border-primary, etc.
                barber: customColors.primary,     // #4F46E5
                secondary: customColors.secondary, // #6366F1
                accent: customColors.accent,       // #818CF8
                neutral: customColors.neutral,     // #F3F4F6
                "base-100": customColors["base-100"], // #FFFFFF (comillas por el guión)
                info: customColors.info,           // #3B82F6
                success: customColors.success,     // #10B981
                warning: customColors.warning,     // #F59E0B
                error: customColors.error,         // #EF4444
            },
        },

        // ❌ ALTERNATIVA NO RECOMENDADA: Si usaras 'colors' en lugar de 'extend.colors'
        // colors: { ... } // Esto REEMPLAZARÍA todos los colores de Tailwind (perderías red-500, blue-300, etc.)
    },

    // ✅ OPCIONAL: Aquí puedes agregar plugins de Tailwind (como @tailwindcss/forms, etc.)
    plugins: [],
} satisfies Config;
