import { create } from "zustand";
import type { InventoryOrderBy, InventoryQuery } from "../api/inventory";
import type { Order } from "../api/types";

// ─── State shape (UI only) ────────────────────────────────────────────────────

type InventoryQueryState = Required<
	Pick<InventoryQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<InventoryQuery, "page" | "limit" | "order" | "orderBy">;

interface InventoryUIState {
	query: InventoryQueryState;
	setQuery: (patch: Partial<InventoryQueryState>) => void;
}

interface LowStockInventoryQueryState {
	threshold: number;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useInventoryStore = create<InventoryUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "ASC" as Order,
		orderBy: "createdAt" as InventoryOrderBy,
		search: undefined,
		productName: undefined,
		providerName: undefined,
		productId: undefined,
		providerId: undefined,
		quantity: undefined,
		receivedAt: undefined,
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

export const useLowStockInventoryQuery = create<LowStockInventoryQueryState>(
	(set) => ({
		threshold: 5,
		setThreshold: (newThreshold: number) => set({ threshold: newThreshold }),
	}),
);
