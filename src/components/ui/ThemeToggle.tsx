"use client";
import { useThemeContext } from "@/context/theme";
import { Button } from "./Button";

interface ThemeToggleProps {
    className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
    const { theme, setTheme } = useThemeContext();

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <Button
            variant="outline"
            onClick={toggleTheme}
            className={`relative w-12 h-12 p-0 overflow-hidden transition-colors duration-300 ${className} cursor-pointer`}
            aria-label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
        >
            {/* Icono de Sol */}
            <svg
                className={`absolute inset-0 w-6 h-6 m-auto transition-transform duration-300 ${theme === "dark" ? "rotate-90 scale-0" : "rotate-0 scale-100"
                    }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>

            {/* Icono de Luna */}
            <svg
                className={`absolute inset-0 w-6 h-6 m-auto transition-transform duration-300 ${theme === "light" ? "-rotate-90 scale-0" : "rotate-0 scale-100"
                    }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
        </Button>
    );
}