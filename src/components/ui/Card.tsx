import type { ReactNode } from "react";
import {
	type CardVariant,
	cardVariants,
} from "@/components/ui/const/cardVariants.style";

export interface CardProps {
	variant?: CardVariant;
	children: ReactNode;
	className?: string;
}

export function Card({
	variant = "default",
	children,
	className = "",
}: CardProps) {
	return (
		<div className={`${cardVariants[variant]} ${className}`}>{children}</div>
	);
}
