import { buttonVariants } from "@/components/ui/const/buttonVariants.style";
import type { ButtonProps } from "./interfaces";

export function Button({
	variant = "primary",
	icon_close = false,
	typeColorIcon,
	children,
	onClick,
	disabled = false,
	className = "",
	type = "button",
}: ButtonProps) {
	return (
		<button
			className={`${icon_close ? buttonVariants.icon_close : buttonVariants[variant] + (typeColorIcon ? ` text-${typeColorIcon}-800` : "")} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
			onClick={onClick}
			disabled={disabled}
			type={type}
			aria-label={
				type === "submit"
					? "Submit button"
					: type === "button"
						? "Button"
						: "Close"
			}
		>
			{children}
		</button>
	);
}
