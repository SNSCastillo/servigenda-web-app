import { twMerge } from "tailwind-merge";

type ClassDictionary = Record<string, boolean | null | undefined>;
type ClassValue =
	| ClassDictionary
	| ClassValue[]
	| bigint
	| boolean
	| null
	| number
	| string
	| undefined;

function toClassName(input: ClassValue): string {
	if (!input) {
		return "";
	}

	if (
		typeof input === "string" ||
		typeof input === "number" ||
		typeof input === "bigint"
	) {
		return String(input);
	}

	if (Array.isArray(input)) {
		let className = "";

		for (const value of input) {
			const resolvedValue = toClassName(value);

			if (!resolvedValue) {
				continue;
			}

			className = className ? `${className} ${resolvedValue}` : resolvedValue;
		}

		return className;
	}

	let className = "";

	for (const [key, value] of Object.entries(input)) {
		if (!value) {
			continue;
		}

		className = className ? `${className} ${key}` : key;
	}

	return className;
}

export function cn(...inputs: ClassValue[]) {
	return twMerge(toClassName(inputs));
}
