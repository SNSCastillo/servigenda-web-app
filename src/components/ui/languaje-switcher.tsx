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
import { usePathname, useRouter } from "@/i18n/navigation";

type LanguageSwitcherProps = {
	className?: string;
};

const languages = [
	{ code: "es", flag: "🇪🇸", label: "Español" },
	{ code: "en", flag: "🇺🇸", label: "English" },
] as const;

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();

	const current =
		languages.find((lang) => lang.code === locale) ?? languages[0];

	const handleLocaleChange = (value: string | null) => {
		if (!value) return;

		router.replace(pathname, {
			locale: value as "es" | "en",
		});
	};

	return (
		<Select value={locale} onValueChange={handleLocaleChange}>
			<SelectTrigger
				aria-label="Cambiar idioma"
				className={`
          h-10 w-full justify-start gap-2 rounded-md border-0 bg-transparent
          px-3 text-sm text-sidebar-foreground/85
          transition hover:bg-sidebar-accent hover:text-sidebar-foreground
          ${className ?? ""}
        `}
			>
				<FaGlobe className="size-4 shrink-0" />
				<span className="flex items-center gap-2">
					<span aria-hidden="true" className="text-base">
						{current.flag}
					</span>
					<span className="text-xs font-medium uppercase">{current.code}</span>
				</span>
				<SelectValue />
			</SelectTrigger>

			<SelectContent align="end" className="min-w-[150px]">
				{languages.map((lang) => (
					<SelectItem
						key={lang.code}
						value={lang.code}
						className="cursor-pointer"
					>
						<span className="flex items-center gap-2">
							<span aria-hidden="true" className="text-base">
								{lang.flag}
							</span>
							<span>{lang.label}</span>
						</span>
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
