"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

type LanguageSwitcherProps = {
	className?: string;
};

const languages = [
	{ code: "es", flag: "🇪🇸" },
	{ code: "en", flag: "🇺🇸" },
] as const;

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
	const locale = useLocale(); // Idioma actual

	return (
		<div className={clsx("flex gap-2", className)}>
			{languages.map(({ code, flag }) => (
				<Link
					key={code}
					locale={code}
					href="/"
					className={clsx(
						"px-3 py-1 rounded transition-colors",
						locale === code
							? "bg-blue-500 text-white"
							: "bg-gray-200 text-gray-800 hover:bg-gray-300",
					)}
				>
					<span>{flag}</span>
				</Link>
			))}
		</div>
	);
}
