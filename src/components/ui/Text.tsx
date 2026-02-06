import { flatTextVariants } from "@/constant";
import type { TextProps } from "./interfaces/textProps.interface";

export function Text({ children, textVariant, className = "" }: TextProps) {
	return (
		<p className={`${flatTextVariants[textVariant]} ${className}`}>
			{children}
		</p>
	);
}
