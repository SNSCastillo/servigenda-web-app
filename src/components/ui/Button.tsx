import { ButtonVariant, buttonVariants } from "@/components/ui/const/buttonVariants.style";
import { ReactNode } from "react";

export interface ButtonProps {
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