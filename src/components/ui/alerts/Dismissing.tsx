"use client";

import { clsx } from "clsx";
import { useEffect, useState } from "react";
import type { AlertType } from "@/constant";
import { Button } from "../Button";

interface DismissingProps {
	text: string;
	type?: AlertType;
}

//const iconColors: Record<AlertType, "green" | "red" | "blue" | "yellow"> = {
//	success: "green",
//	error: "red",
//	info: "blue",
//	warning: "yellow",
//};

const bgColors: Record<AlertType, string> = {
	success: "bg-green-100 text-green-800",
	error: "bg-red-100 text-red-800",
	info: "bg-blue-100 text-blue-800",
	warning: "bg-yellow-100 text-yellow-800",
};

const Dismissing = ({ text, type = "success" }: DismissingProps) => {
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		if (!visible) return;
		const timer = setTimeout(() => setVisible(false), 5000);
		return () => clearTimeout(timer);
	}, [visible]);

	if (!visible) return null;

	return (
		<div
			className={`fixed top-6 right-6 z-50 flex items-center p-4 mb-4 text-sm rounded-md shadow-lg ${bgColors[type]}`}
			role="alert"
		>
			<svg
				className="w-4 h-4 shrink-0 mt-0.5 md:mt-0"
				aria-hidden="true"
				xmlns="http://www.w3.org/2000/svg"
				width="24"
				height="24"
				fill="none"
				viewBox="0 0 24 24"
			>
				<path
					stroke="currentColor"
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth="2"
					d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
				/>
			</svg>
			<span className="sr-only">Info</span>
			<div className="ms-2 text-sm">
				<strong className="font-medium">{text}</strong>
			</div>
			<Button
				icon_close={true}
				className={clsx(
					"cursor-pointer hover:bg-opacity-30 inline-flex items-center justify-center h-8 w-8",
					bgColors[type],
				)}
				onClick={() => setVisible(false)}
			>
				<span className="sr-only">Close</span>
				<svg
					className="w-4 h-4"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					fill="none"
					viewBox="0 0 24 24"
				>
					<path
						stroke="currentColor"
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						d="M6 18 17.94 6M18 18 6.06 6"
					/>
				</svg>
			</Button>
		</div>
	);
};

export default Dismissing;
