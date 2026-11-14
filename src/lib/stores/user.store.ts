import { create } from "zustand";

export interface UserProfile {
	id: string;
	name: string;
	email: string;
	avatarUrl?: string;
}

export interface Role {
	id: string;
	level: number;
	name: string;
	isActive?: boolean;
}

interface UserStore {
	user: UserProfile | null;
	messageNotification: string;
	isLoading: boolean;
	setUser: (user: UserProfile | null) => void;
	setMessageNotification: (msg: string) => void;
	setIsLoading: (loading: boolean) => void;
}

export const useUserStore = create<UserStore>((set) => ({
	user: null,
	messageNotification: "",
	isLoading: true,
	setUser: (user) => set({ user }),
	setMessageNotification: (msg) => set({ messageNotification: msg }),
	setIsLoading: (loading) => set({ isLoading: loading }),
}));
