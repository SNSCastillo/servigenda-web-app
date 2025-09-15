import { textVariants } from "@/components/ui/const/textVariants.style";
import { TextProps } from "./interfaces/textProps.interface";

export function TextLight({ size = "medium", children, className = "" }: TextProps) {
    return (
        <p className={`${textVariants.body_light[size]} ${className}`}>
            {children}
        </p>
    );
}