import type { Metadata } from "next";
import { 
  Geist,
   Geist_Mono 
  } from "next/font/google";
import "./globals.css";
import ThemeContextProvider from "@/context/theme/ThemeContext";
import { hasExternalOtelApiPackage } from "next/dist/build/webpack-config";

import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barbería App",
  description: "Agenda tu cita en la barbería de la ciudad",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({children, params}: Props) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-success`}
      >
        <ThemeContextProvider>
          <NextIntlClientProvider locale={locale} messages={(await import(`@dictionaries/${locale}.json`)).default}>
            {children}
          </NextIntlClientProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}