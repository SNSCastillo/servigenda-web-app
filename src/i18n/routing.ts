import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	// Idiomas soportados
	locales: ["en", "es"],

	// Idioma por defecto
	defaultLocale: "es",

	// Nunca mostrar el prefijo del idioma en la URL
	localePrefix: "never",
});
