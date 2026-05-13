import { LanguageSwitcher } from "@/components/ui/languaje-switcher";

export default function Footer() {
	return (
		<footer className="border-t border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-300">
			<div className="mx-auto max-w-7xl flex w-full flex-col gap-1 sm:flex-row sm:items-center sm:justify-end">
				<LanguageSwitcher />
				<p>© {new Date().getFullYear()} BarberApp</p>
			</div>
		</footer>
	);
}
