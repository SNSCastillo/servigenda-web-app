import { textVariants } from "@/components/ui/const/textVariants.style";
import type { TextProps } from "./interfaces/textProps.interface";

export function Text({ children, className = "" }: TextProps) {
	return (
		<p className={`${textVariants.body.large} ${className}`}>{children}</p>
	);
}
