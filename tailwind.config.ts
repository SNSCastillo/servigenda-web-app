import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/**/*.{js,ts,jsx,tsx,mdx}"
    ],
    theme: {
        extend: {
            colors: {
                // Colores claros
                'primary': '#1e293b', // azul oscuro
                'secondary': '#64748b',
                'accent': '#f59e42ff',
                'neutral': '#f3f4f6',
                'base-100': '#fff',
                'success': '#22c55e',
                'warning': '#facc15',
                'error': '#ef4444',
                'info': '#38bdf8',
                // Colores para dark mode
                'dark-primary': '#0f172a',
                'dark-secondary': '#334155',
                'dark-accent': '#ea580c',
                'dark-neutral': '#18181b',
                'dark-base-100': '#18181b',
                'dark-success': '#16a34a',
                'dark-warning': '#ca8a04',
                'dark-error': '#b91c1c',
                'dark-info': '#0ea5e9',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Merriweather', 'serif'],
            }
        }
    },
    plugins: [],
};

export default config;