"use client"; // Importante poner esto cuando usamos useState o useEffect, etc
import { useEffect, useMemo, useState } from "react";
import { ThemeContext } from ".";

/**
 * ThemeContextProvider component
 * @param param0 - The children to render within the provider
 * @returns The ThemeContext provider with the theme state
 */
export default function ThemeContextProvider({ children }: { children: React.ReactNode }) {
    // Inicialmente usar 'light' para que el marcado inicial coincida con el render del servidor.
    const [theme, setTheme] = useState<string>('light');

    // Tras la hidratación, leer el valor guardado en localStorage y actualizar si difiere.
    useEffect(() => {
        try {
            const stored = localStorage.getItem('theme');
            if (stored && stored !== theme) {
                setTheme(stored);
            }
        } catch (e) {
            // ignore
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Sincroniza la clase 'dark' y localStorage cuando cambie `theme`.
    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            // ignore
        }
    }, [theme]);

    const values = useMemo(() => ({ theme: theme || "light", setTheme }), [theme]);

    return (
        <ThemeContext.Provider value={values} >
            {children}
        </ThemeContext.Provider>
    );
}