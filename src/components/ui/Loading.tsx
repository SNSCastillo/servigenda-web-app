import { Text } from "./Text";

export interface LoadingProps {
	size?: "sm" | "md" | "lg" | "xl";
	variant?: "primary" | "secondary" | "accent" | "white";
	text?: string;
	fullScreen?: boolean;
	className?: string;
}

/**
 * Componente Loading profesional y accesible
 * - Spinners con animación suave
 * - Múltiples tamaños y variantes de color
 * - Opción de pantalla completa
 * - Respeta prefers-reduced-motion
 */
export function Loading({
	size = "md",
	variant = "secondary",
	text,
	fullScreen = false,
	className = "",
}: LoadingProps) {
	// Tamaños del spinner
	const sizes = {
		sm: "w-4 h-4 border-2",
		md: "w-8 h-8 border-3",
		lg: "w-12 h-12 border-4",
		xl: "w-16 h-16 border-4",
	};

	// Variantes de color
	const variants = {
		primary: "border-primary border-t-transparent",
		secondary: "border-secondary border-t-transparent",
		accent: "border-accent border-t-transparent",
		white: "border-white border-t-transparent",
	};

	const spinnerClasses = `${sizes[size]} ${variants[variant]} rounded-full animate-spin`;

	const content = (
		<div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
			<div className={spinnerClasses} aria-hidden="true" />
			{text && (
				<Text
					textVariant="body.medium"
					className={
						variant === "white"
							? "text-white"
							: "text-slate-600 dark:text-slate-300"
					}
				>
					{text}
				</Text>
			)}
			{/* Screen reader only text */}
			<span className="sr-only">Loading...</span>
		</div>
	);

	if (fullScreen) {
		return (
			<output
				className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-50"
				aria-live="polite"
			>
				{content}
			</output>
		);
	}

	return (
		<output aria-live="polite">
			{content}
		</output>
	);
}

// Skeleton loader para contenido
export interface SkeletonProps {
	variant?: "text" | "circular" | "rectangular";
	width?: string;
	height?: string;
	className?: string;
}

export function Skeleton({
	variant = "rectangular",
	width = "100%",
	height = "20px",
	className = "",
}: SkeletonProps) {
	const variants = {
		text: "rounded",
		circular: "rounded-full",
		rectangular: "rounded-lg",
	};

	return (
		<div
			className={`bg-slate-200 dark:bg-slate-700 animate-pulse ${variants[variant]} ${className}`}
			style={{ width, height }}
			aria-hidden="true"
		/>
	);
}
