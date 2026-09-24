import { create } from "zustand";
import type { Order } from "@/constant";
import type { ServiceOrderBy, ServicesQuery } from "../api/services";

type ServicesQueryState = Required<
	Pick<ServicesQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<ServicesQuery, "page" | "limit" | "order" | "orderBy">;

interface ServicesUIState {
	query: ServicesQueryState;
	setQuery: (patch: Partial<ServicesQueryState>) => void;
}

export const useServicesStore = create<ServicesUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "DESC" as Order,
		orderBy: "createdAt" as ServiceOrderBy,
		search: undefined,
		name: undefined,
		description: undefined,
		price: undefined,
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
