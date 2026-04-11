import type { ReactNode } from "react";
import {
	type CardVariant,
	cardVariants,
} from "@/components/ui/const/cardVariants.style";

export interface CardProps {
	variant?: CardVariant;
	children: ReactNode;
	className?: string;
	onClick?: () => void;
	as?: "div" | "article" | "section";
	"aria-label"?: string;
}

/**
 * Componente Card profesional y accesible
 * - Múltiples variantes visuales
 * - Interactividad opcional con onClick
 * - Transiciones suaves sin layout shift
 * - Semántica HTML apropiada
 */
export function Card({
	variant = "default",
	children,
	className = "",
	onClick,
	as: Component = "div",
	"aria-label": ariaLabel,
}: CardProps) {
	const isInteractive = !!onClick || variant === "interactive";

	return (
		<Component
			className={`${cardVariants[variant]} ${className}`}
			onClick={onClick}
			role={isInteractive ? "button" : undefined}
			tabIndex={isInteractive ? 0 : undefined}
			onKeyDown={
				isInteractive
					? (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								onClick?.();
							}
						}
					: undefined
			}
			aria-label={ariaLabel}
		>
			{children}
		</Component>
	);
}
