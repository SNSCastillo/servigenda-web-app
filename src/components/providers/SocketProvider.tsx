"use client";

import { useEffect } from "react";
import { io } from "socket.io-client";
import {
	type Notification,
	useNotificationStore,
} from "@/lib/stores/utils/socket.store";

export default function SocketProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const addNotification = useNotificationStore(
		(state) => state.addNotification,
	);
	//const { addNotification } = useNotificationStore();

	useEffect(() => {
		const socket = io(process.env.NEXT_PUBLIC_WEBSOCKET_URL);

		const handleNotification = (data: Notification) => {
			addNotification(data);
		};

		socket.on("event-for-back", handleNotification);

		return () => {
			socket.off("event-for-back", handleNotification);
			socket.disconnect();
		};
	}, [addNotification]);

	return <>{children}</>;
}
