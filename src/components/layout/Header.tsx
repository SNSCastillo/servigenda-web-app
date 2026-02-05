"use client";

import { useState } from "react";
import { FaBars, FaTimes, FaUser, FaCog } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { FaScissors } from "react-icons/fa6";

/**
 * Header profesional para BarberApp
 * - Responsive con menú móvil
 * - Logo y navegación principal
 * - Estados hover suaves
 * - Focus states accesibles
 */
export default function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const navLinks = [
		{ label: "Dashboard", href: "/dashboard" },
		{ label: "Appointments", href: "/appointments" },
		{ label: "Customers", href: "/customers" },
		{ label: "Services", href: "/services" },
	];

	return (
		<header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-sm">
			<nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between h-16">
					{/* Logo */}
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
							<FaScissors className="w-5 h-5 text-white" />
						</div>
						<h1 className="text-xl font-display font-bold text-slate-900 dark:text-white">
							BarberApp
						</h1>
					</div>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-8">
						{navLinks.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className="text-slate-600 dark:text-slate-300 hover:text-secondary dark:hover:text-secondary transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 rounded px-2 py-1"
							>
								{link.label}
							</a>
						))}
					</div>

					{/* User Actions */}
					<div className="hidden md:flex items-center gap-4">
						<Button
							variant="ghost"
							icon_close={false}
							ariaLabel="User settings"
							className="!min-h-[40px] !p-2"
						>
							<FaCog className="w-5 h-5" />
						</Button>
						<Button
							variant="ghost"
							icon_close={false}
							ariaLabel="User profile"
							className="!min-h-[40px] !p-2"
						>
							<FaUser className="w-5 h-5" />
						</Button>
					</div>

					{/* Mobile Menu Button */}
					<div className="md:hidden">
						<Button
							variant="ghost"
							icon_close={false}
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							ariaLabel={mobileMenuOpen ? "Close menu" : "Open menu"}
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

				{/* Mobile Menu */}
				{mobileMenuOpen && (
					<div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 animate-slide-down">
						<div className="flex flex-col gap-2">
							{navLinks.map((link) => (
								<a
									key={link.href}
									href={link.href}
									className="px-4 py-3 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
									onClick={() => setMobileMenuOpen(false)}
								>
									{link.label}
								</a>
							))}
							<div className="flex items-center gap-2 px-4 pt-4 border-t border-slate-200 dark:border-slate-800">
								<Button
									variant="ghost"
									icon_close={false}
									ariaLabel="User settings"
									className="flex-1"
								>
									<FaCog className="w-5 h-5 mr-2" />
									Settings
								</Button>
								<Button
									variant="ghost"
									icon_close={false}
									ariaLabel="User profile"
									className="flex-1"
								>
									<FaUser className="w-5 h-5 mr-2" />
									Profile
								</Button>
							</div>
						</div>
					</div>
				)}
			</nav>
		</header>
	);
}

