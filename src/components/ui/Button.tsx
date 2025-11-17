import type { ReactNode } from "react";
import {
	type ButtonVariant,
	buttonVariants,
} from "@/components/ui/const/buttonVariants.style";

export interface ButtonProps {
	variant?: ButtonVariant;
	children: ReactNode;
	onClick?: () => void;
	disabled?: boolean;
	className?: string; // Para clases adicionales si necesitas
	type?: "button" | "submit" | "reset";
}

export function Button({
	variant = "primary",
	children,
	onClick,
	disabled = false,
	className = "",
	type = "button",
}: ButtonProps) {
	return (
		<button
			className={`${buttonVariants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
			onClick={onClick}
			disabled={disabled}
			type={type}
		>
			{children}
		</button>
	);
}
