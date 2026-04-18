import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { routing } from "@/i18n/routing";
import "./globals.css";
import QueryProvider from "@/components/providers/QueryProvider";
import ThemeContextProvider from "@/context/theme/provider";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

type Props = {
	children: ReactNode;
	params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;

	const titles: Record<string, string> = {
		es: "Barbería App - El Mejor Lugar para tu Corte",
		en: "Barber App - Best Place for Your Haircut",
	};

	const descriptions: Record<string, string> = {
		es: "Agenda tu cita en la barbería de la ciudad",
		en: "Book your appointment at the best barber shop in town",
	};

	return {
		title: titles[locale] || titles.es,
		description: descriptions[locale] || descriptions.es,
	};
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: Props) {
	const { locale } = await params;

	// Validar locale
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	// Cargar diccionarios
	let messages = {};
	try {
		messages = (await import(`@dictionaries/${locale}.json`)).default;
	} catch (error) {
		console.error(`Error loading dictionary for ${locale}:`, error);
		messages = (await import("@dictionaries/es.json")).default;
	}

	// Solo estamos compartiendo el layout, no hay lógica adicional aquí
	// Esto quiere decir que en todas las páginas bajo /[locale] se aplicará este layout, incluyendo la provisión de contexto para internacionalización y tema.

	return (
		<html lang={locale} suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<NextIntlClientProvider locale={locale} messages={messages}>
					<QueryProvider>
						<ThemeContextProvider>{children}</ThemeContextProvider>
					</QueryProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
