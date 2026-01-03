import type { ReactNode } from "react";
import type { TypeButton, typeColorIcon } from "@/constant";
import type { ButtonVariant } from "../const/buttonVariants.style";

export interface ButtonProps {
	variant?: ButtonVariant;
	icon_close?: boolean;
	children: ReactNode;
	onClick?: () => void;
	disabled?: boolean;
	className?: string; // Para clases adicionales si necesitas
	type?: TypeButton;
	typeColorIcon?: typeColorIcon;
}
