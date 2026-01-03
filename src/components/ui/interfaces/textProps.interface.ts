import type { ReactNode } from "react";
import type { FlatTextVariant } from "@/constant";

export interface TextProps {
	textVariant: FlatTextVariant;
	children: ReactNode;
	className?: string;
}
