"use client";
import pkg from "../../../package.json";

export default function Footer() {
	return (
		<footer className="px-4 py-2 text-xs text-slate-500 dark:text-slate-400 shadow-sm w-full">
			<div className="mx-auto max-w-7xl flex flex-row items-center justify-end gap-1">
				<p>
					© {new Date().getFullYear()} Servigenda | v{pkg.version}
				</p>
			</div>
		</footer>
	);
}
