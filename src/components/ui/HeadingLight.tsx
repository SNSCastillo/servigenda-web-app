import { textVariants } from "@/components/ui/const/textVariants.style";
import type { HeadingProps } from "./interfaces/headingProps.interface";

export function HeadingLight({
	level,
	children,
	className = "",
}: HeadingProps) {
	const headingClass =
		textVariants.heading_light[
			`h${level}` as keyof typeof textVariants.heading_light
		];

	// Renderizado condicional
	if (level === 1)
		return <h1 className={`${headingClass} ${className}`}>{children}</h1>;
	if (level === 2)
		return <h2 className={`${headingClass} ${className}`}>{children}</h2>;
	if (level === 3)
		return <h3 className={`${headingClass} ${className}`}>{children}</h3>;
	return <h4 className={`${headingClass} ${className}`}>{children}</h4>;
}
