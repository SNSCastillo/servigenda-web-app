"use client";

import Image from "next/image";
import { useState } from "react";
import { FaBars, FaCog, FaTimes, FaUser } from "react-icons/fa";
import { Button } from "@/components/ui/button";
//import { LanguageSwitcher } from "@/components/ui/languaje-switcher";
import { useUserStore } from "@/lib/stores/user.store";
import { ThemeToggle } from "../ui/theme-toggle";

/**
 * Header profesional para BarberApp
 * - Responsive con menú móvil
 * - Logo y navegación principal
 * - Estados hover suaves
 * - Focus states accesibles
 */
export default function Header({ children }: { children?: React.ReactNode }) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const user = useUserStore((s) => s.user);

	return (
		<header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-sm w-full">
			<nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{children}
					{/* Logo */}

					{/* Desktop Navigation */}

					{/* User Actions */}
					<div className="hidden md:flex items-center gap-4">
						{/* 	<LanguageSwitcher /> */}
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
								console.debug("User profile clicked");
							}}
						>
							{user?.avatarUrl ? (
								<Image
									src={user?.avatarUrl || "/img/logo.png"}
									alt={user?.email || "User Avatar"}
									width={30}
									height={30}
									className="rounded-full object-cover"
								/>
							) : (
								<FaUser className="w-5 h-5" />
							)}
						</Button>
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden">
						<Button
							variant="ghost"
							icon_close={false}
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
							className="!min-h-[44px] !min-w-[44px]"
						>
							{mobileMenuOpen ? (
								<FaTimes className="w-6 h-6" />
							) : (
								<FaBars className="w-6 h-6" />
							)}
						</Button>
					</div>
				</div>
			</nav>
		</header>
	);
}
