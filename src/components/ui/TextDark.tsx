import { textVariants } from "@/components/ui/const/textVariants.style";
import { TextProps } from "./interfaces/textProps.interface";

export function TextDark({ size = "medium", children, className = "" }: TextProps) {
    return (
        <p className={`${textVariants.body_dark[size]} ${className}`}>
            {children}
        </p>
    );
}