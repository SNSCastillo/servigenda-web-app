import { create } from "zustand";
import type { Order } from "../api/types";
import type { UsersOrderBy, UsersQuery } from "../api/users";

type UsersQueryState = Required<
	Pick<UsersQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<UsersQuery, "page" | "limit" | "order" | "orderBy">;

interface UsersUIState {
	query: UsersQueryState;
	setQuery: (patch: Partial<UsersQueryState>) => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useUsersStore = create<UsersUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "ASC" as Order,
		orderBy: "createdAt" as UsersOrderBy,
		search: undefined,
		username: undefined,
		email: undefined,
		phone: undefined,
		status: undefined,
		lastLogin: undefined,
		isVerified: undefined,
	},

	setQuery(patch) {
		const isPageChange = "page" in patch;
		set((s) => ({
			query: {
				...s.query,
				...patch,
				page: isPageChange ? (patch.page ?? 1) : 1,
			},
		}));
	},
}));
