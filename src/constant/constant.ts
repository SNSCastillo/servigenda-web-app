import type { FlatTextVariant } from "./types";

export const ALERT_TYPES = {
	ERROR: "error",
	SUCCESS: "success",
	INFO: "info",
	WARNING: "warning",
	NINGUNO: "ninguno",
} as const;

export const flatTextVariants: Record<FlatTextVariant, string> = {
	"heading.h1": "text-4xl font-bold mb-4",
	"heading.h2": "text-3xl font-bold mb-3",
	"heading.h3": "text-2xl font-semibold mb-2",
	"heading.h4": "text-xl font-semibold mb-2",
	"body.large": "text-lg leading-relaxed",
	"body.medium": "text-base leading-relaxed",
	"body.small": "text-sm leading-relaxed",
	"accent.primary": "text-lg font-medium",
	"accent.secondary": "text-lg font-medium",
};
