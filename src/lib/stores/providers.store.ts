import { create } from "zustand";
import type { Order } from "@/constant";
import type { ProviderOrderBy, ProviderQuery } from "../api/providers";

type ProvidersQueryState = Required<
	Pick<ProviderQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<ProviderQuery, "page" | "limit" | "order" | "orderBy">;

interface ProvidersUIState {
	query: ProvidersQueryState;
	setQuery: (patch: Partial<ProvidersQueryState>) => void;
}

export const useProvidersStore = create<ProvidersUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "DESC" as Order,
		orderBy: "createdAt" as ProviderOrderBy,
		search: undefined,
		name: undefined,
		description: undefined,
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
