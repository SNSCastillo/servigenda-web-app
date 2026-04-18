import { create } from "zustand";
import type {
	AppointmentOrderBy,
	AppointmentsQuery,
} from "../api/appointments";
import type { Order } from "../api/types";

// ─── State shape (UI only) ────────────────────────────────────────────────────

type AppointmentsQueryState = Required<
	Pick<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">;

interface AppointmentsUIState {
	query: AppointmentsQueryState;
	setQuery: (patch: Partial<AppointmentsQueryState>) => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAppointmentsStore = create<AppointmentsUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "ASC" as Order,
		orderBy: "createdAt" as AppointmentOrderBy,
		search: undefined,
		status: undefined,
		appointmentDate: undefined,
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
