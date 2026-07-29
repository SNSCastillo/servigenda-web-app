"use client";

import { useEffect } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import type { AlertType } from "@/constant";
import { cn } from "@/lib/utils";
import { Button } from "../button";

interface DismissingProps {
	notificationKey: string;
	text: string;
	type?: AlertType;
	removeNotification: (id: string) => void;
}

const bgColors: Record<AlertType, string> = {
	success: "bg-green-100 text-green-800",
	error: "bg-red-100 text-red-800",
	info: "bg-blue-100 text-blue-800",
	warning: "bg-yellow-100 text-yellow-800",
	ninguno: "bg-gray-100 text-gray-800",
};

const Dismissing = ({
	notificationKey,
	text,
	type = "success",
	removeNotification,
}: DismissingProps) => {
	useEffect(() => {
		const timer = setTimeout(() => {
			removeNotification(notificationKey);
		}, 5000);

		return () => clearTimeout(timer);
	}, [notificationKey, removeNotification]);

	return (
		<div
			className={`fixed top-6 right-6 z-50 flex items-center p-4 mb-4 text-sm rounded-md shadow-lg animate-slide-up ${bgColors[type]}`}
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
				variant="naked"
				size="icon"
				className={cn(
					"cursor-pointer hover:bg-opacity-30 inline-flex items-center justify-center",
					bgColors[type],
				)}
				onClick={() => removeNotification(notificationKey)}
			>
				<span className="sr-only">Close</span>
				<IoIosCloseCircle />
			</Button>
		</div>
	);
};

export default Dismissing;
