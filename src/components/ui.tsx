// ✅ COMPONENTES REUTILIZABLES PARA LA BARBERÍA
import { buttonVariants, cardVariants, textVariants, type ButtonVariant, type CardVariant } from "@/constant/styles";
import { ReactNode } from "react";

// 🔘 COMPONENTE BOTÓN INTELIGENTE
interface ButtonProps {
    variant?: ButtonVariant;
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    className?: string; // Para clases adicionales si necesitas
}

export function Button({
    variant = "primary",
    children,
    onClick,
    disabled = false,
    className = ""
}: ButtonProps) {
    return (
        <button
            className={`${buttonVariants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}

// 📱 COMPONENTE TARJETA
interface CardProps {
    variant?: CardVariant;
    children: ReactNode;
    className?: string;
}

export function Card({ variant = "default", children, className = "" }: CardProps) {
    return (
        <div className={`${cardVariants[variant]} ${className}`}>
            {children}
        </div>
    );
}

// 📝 COMPONENTES DE TEXTO
interface HeadingProps {
    level: 1 | 2 | 3 | 4;
    children: ReactNode;
    className?: string;
}

export function Heading({ level, children, className = "" }: HeadingProps) {
    const headingClass = textVariants.heading[`h${level}` as keyof typeof textVariants.heading];

    // Renderizado condicional más simple y sin errores
    if (level === 1) return <h1 className={`${headingClass} ${className}`}>{children}</h1>;
    if (level === 2) return <h2 className={`${headingClass} ${className}`}>{children}</h2>;
    if (level === 3) return <h3 className={`${headingClass} ${className}`}>{children}</h3>;
    return <h4 className={`${headingClass} ${className}`}>{children}</h4>;
}

interface TextProps {
    size?: "large" | "medium" | "small";
    children: ReactNode;
    className?: string;
}

export function Text({ size = "medium", children, className = "" }: TextProps) {
    return (
        <p className={`${textVariants.body[size]} ${className}`}>
            {children}
        </p>
    );
}
