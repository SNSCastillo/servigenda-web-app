import { create } from "zustand";
import type { ServiceOrderBy, ServicesQuery } from "../api/services";
import type { Order } from "../api/types";

// ─── State shape (UI only) ────────────────────────────────────────────────────

type ServicesQueryState = Required<
	Pick<ServicesQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<ServicesQuery, "page" | "limit" | "order" | "orderBy">;

interface ServicesUIState {
	query: ServicesQueryState;
	setQuery: (patch: Partial<ServicesQueryState>) => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useServicesStore = create<ServicesUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "ASC" as Order,
		orderBy: "createdAt" as ServiceOrderBy,
		search: undefined,
		name: undefined,
		description: undefined,
		price: undefined,
	},

	setQuery(patch) {
		// Reset to page 1 when any filter/sort changes (except page itself)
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
