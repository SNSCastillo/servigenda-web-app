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
	{ code: "es", label: "Español" },
	{ code: "en", label: "English" },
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
          h-10 w-full justify-start gap-2 border-0 text-sidebar-foreground/85 hover:cursor-pointer
          px-2 text-sm
          transition
          ${className ?? ""}
        `}
			>
				<FaGlobe className="size-4 shrink-0" />
				<span className="flex items-center gap-2">
					<span className="text-xs font-medium">{current.label}</span>
				</span>
				<SelectValue />
			</SelectTrigger>
			<SelectContent align="end" className="min-w-[150px] rounded-md">
				{languages.map((lang) => (
					<SelectItem
						key={lang.code}
						value={lang.code}
						className="cursor-pointer rounded-md"
					>
						<span className="flex items-center gap-2">
							<span>{lang.label}</span>
						</span>
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
