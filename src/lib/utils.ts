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

type StatefulClassName<State> =
	| string
	| ((state: State) => string | undefined)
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

export function mergeClassName<State>(
	className: StatefulClassName<State>,
	...inputs: ClassValue[]
) {
	const baseClassName = cn(...inputs);

	if (typeof className === "function") {
		return (state: State) => cn(baseClassName, className(state));
	}

	return cn(baseClassName, className);
}

/**
 *
  cn sirve para esto:
  string + string + condicionales normales

  Ejemplo mental:
  si className es "p-2 text-xs", cn lo mezcla bien.

  mergeClassName sirve para esto:
  base fija + className que a veces es string y a veces es función(state)

  Ejemplo mental:
  si className viene como state => state.open ? "bg-red" : "bg-blue", cn no sabe resolver eso. mergeClassName sí lo preserva y lo combina correctamente.

  Regla práctica rápida:

  Si el componente recibe React.ComponentProps<"div">, React.ComponentProps<"button">, React.ComponentProps<"main">, normalmente cn.
  Si recibe props de Base UI, como SelectPrimitive, TooltipPrimitive, DialogPrimitive, ButtonPrimitive, SeparatorPrimitive, o hereda de un wrapper que ya expone ese tipo, entonces probablemente mergeClassName.
  Si ves un error parecido a string | ((state) => string) no asignable a ClassValue, ahí tienes que usar mergeClassName.
 */
