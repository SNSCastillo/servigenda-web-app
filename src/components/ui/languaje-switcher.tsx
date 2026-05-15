"use client";

import { useLocale } from "next-intl";
import { FaGlobe } from "react-icons/fa";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Link } from "@/i18n/navigation";

type LanguageSwitcherProps = {
	className?: string;
};

const languages = [
	{ code: "es", flag: "🇪🇸" },
	{ code: "en", flag: "🇺🇸" },
] as const;

const LANGUAGE_SWITCHER_TRIGGER_ID = "language-switcher-trigger";

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
	const locale = useLocale();
	const current = languages.find((l) => l.code === locale);

	return (
		<Select value={locale} onValueChange={() => {}}>
			<SelectTrigger
				id={LANGUAGE_SWITCHER_TRIGGER_ID}
				className={className}
				aria-label="Cambiar idioma"
			>
				<FaGlobe className="w-4 h-4" />
				<SelectValue>
					<span className="text-base select-none" aria-hidden="true">
						{current?.flag}
					</span>
					<span className="ml-1 text-xs">{current?.code.toUpperCase()}</span>
				</SelectValue>
			</SelectTrigger>
			<SelectContent align="end">
				{languages.map((lang) => (
					<SelectItem
						value={lang.code}
						key={lang.code}
						className="hover:bg-primary/10"
					>
						<Link locale={lang.code} href="/">
							<span className="text-lg select-none" aria-hidden="true">
								{lang.flag}
							</span>
							<span className="ml-2">{lang.code.toUpperCase()}</span>
						</Link>
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
