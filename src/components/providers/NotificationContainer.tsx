"use client";

import { Fragment } from "react";
import Dismissing from "@/components/ui/alerts/dismissing";
import { useNotificationStore } from "@/lib/stores/utils/socket.store";

export default function NotificationContainer() {
	const { notifications, removeNotification } = useNotificationStore();
	return (
		<Fragment>
			{notifications.length > 0 &&
				notifications.map((n) => (
					<Dismissing
						key={n.id}
						notificationKey={n.id}
						text={n.message}
						type={n.type}
						removeNotification={removeNotification}
					/>
				))}
		</Fragment>
	);
}
