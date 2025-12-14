export const textVariants = {
	heading: {
		h1: "text-4xl font-bold mb-4",
		h2: "text-3xl font-bold mb-3",
		h3: "text-2xl font-semibold mb-2",
		h4: "text-xl font-semibold mb-2",
	},
	body: {
		large: "text-lg leading-relaxed",
		medium: "text-base leading-relaxed",
		small: "text-sm leading-relaxed",
	},
	accent: {
		primary: "text-lg font-medium",
		secondary: "text-lg font-medium",
	},
} as const;

export type TextVariant = keyof typeof textVariants;
