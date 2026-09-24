import { create } from "zustand";
import type { Order } from "@/constant";
import type { ClientsOrderBy, ClientsQuery } from "../api/clients";

type ClientsQueryState = Required<
	Pick<ClientsQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<ClientsQuery, "page" | "limit" | "order" | "orderBy">;

interface ClientsUIState {
	query: ClientsQueryState;
	setQuery: (patch: Partial<ClientsQueryState>) => void;
}

export const useClientsStore = create<ClientsUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "DESC" as Order,
		orderBy: "createdAt" as ClientsOrderBy,
		search: undefined,
		name: undefined,
		email: undefined,
		telephone: undefined,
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
