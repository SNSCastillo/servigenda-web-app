import { ReactNode } from "react";

export interface TextProps {
    size?: "large" | "medium" | "small";
    children: ReactNode;
    className?: string;
}