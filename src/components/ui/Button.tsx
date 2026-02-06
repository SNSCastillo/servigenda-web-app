import { buttonVariants } from "@/components/ui/const/buttonVariants.style";
import type { ButtonProps } from "./interfaces";

/**
 * Componente Button accesible y profesional
 * - Touch targets mínimos de 44x44px (WCAG 2.1 AA)
 * - Estados de focus visibles
 * - Aria-labels descriptivos
 * - Transiciones suaves sin layout shift
 */
export function Button({
	variant = "primary",
	icon_close = false,
	children,
	onClick,
	disabled = false,
	className = "",
	type = "button",
	ariaLabel,
}: ButtonProps) {
	// Generar aria-label apropiado si no se proporciona
	const defaultAriaLabel = icon_close
		? "Close"
		: type === "submit"
			? "Submit form"
			: typeof children === "string"
				? children
				: "Button";

	return (
		<button
			className={`${icon_close ? buttonVariants.icon_close : buttonVariants[variant]} ${className}`}
			onClick={onClick}
			disabled={disabled}
			type={type}
			aria-label={ariaLabel || defaultAriaLabel}
			aria-disabled={disabled}
		>
			{children}
		</button>
	);
}
