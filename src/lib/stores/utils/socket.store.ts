import { create } from "zustand";
import type { AlertType } from "@/constant";

export interface Notification {
	id: string;
	message: string;
	type: AlertType;
}

interface NotificationStore {
	notifications: Notification[];
	addNotification: (notification: Notification) => void;
	removeNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
	notifications: [],
	addNotification: (notification) =>
		set((state) => ({
			notifications: [...state.notifications, notification],
		})),
	removeNotification: (id) =>
		set((state) => ({
			notifications: state.notifications.filter((n) => n.id !== id),
		})),
}));
