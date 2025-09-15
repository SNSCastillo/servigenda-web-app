import { CardVariant, cardVariants } from "@/components/ui/const/cardVariants.style";
import { ReactNode } from "react";

export interface CardProps {
    variant?: CardVariant;
    children: ReactNode;
    className?: string;
}

export function Card({ variant = "default", children, className = "" }: CardProps) {
    return (
        <div className={`${cardVariants[variant]} ${className}`}>
            {children}
        </div>
    );
}