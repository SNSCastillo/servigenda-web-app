import type { ReactNode } from "react";
import { type FlatTextVariant, flatTextVariants } from "@/constant";

interface TextProps {
	textVariant: FlatTextVariant;
	children: ReactNode;
	className?: string;
}

export function Text({ children, textVariant, className = "" }: TextProps) {
	return (
		<p className={`${flatTextVariants[textVariant]} ${className}`}>
			{children}
		</p>
	);
}
