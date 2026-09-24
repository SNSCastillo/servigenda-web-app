"use client";

import { FaCog } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/lib/stores/user.store";
import { ThemeToggle } from "../ui/theme-toggle";
import UserAvatar from "../ui/user/avatar";

/**
 * Header profesional para BarberApp
 * - Responsive con menú móvil
 * - Logo y navegación principal
 * - Estados hover suaves
 * - Focus states accesibles
 */
export default function Header({ children }: { children?: React.ReactNode }) {
	const user = useUserStore((s) => s.user);

	return (
		<header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-sm w-full">
			<nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{children}

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-4">
						<ThemeToggle />
						<Button
							variant="naked"
							icon_close={false}
							aria-label="User settings"
							className="!min-h-[40px] !p-2"
						>
							<FaCog className="w-5 h-5" />
						</Button>
						<Button
							variant="naked"
							icon_close={true}
							aria-label="User profile"
							size="icon"
							onClick={() => {
								console.debug("User avatar clicked");
							}}
						>
							<UserAvatar
								url={user?.avatarUrl}
								email={user?.email}
								width={30}
								height={30}
							/>
						</Button>
					</div>
				</div>
			</nav>
		</header>
	);
}
