import { create } from "zustand";
import {
	type Appointment,
	type AppointmentOrderBy,
	type AppointmentsQuery,
	getAppointments,
	type Order,
} from "../api/appointments";

// ─── State shape ──────────────────────────────────────────────────────────────

interface AppointmentsState {
	// result
	data: Appointment[];
	total: number;
	loading: boolean;
	error: string | null;

	// query params
	query: Required<
		Pick<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">
	> &
		Omit<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">;

	// actions
	setQuery: (patch: Partial<AppointmentsState["query"]>) => void;
	fetch: () => Promise<void>;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAppointmentsStore = create<AppointmentsState>((set, get) => ({
	data: [],
	total: 0,
	loading: false,
	error: null,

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
		// Auto-fetch with updated query (get() always reads latest state)
		get().fetch();
	},

	async fetch() {
		set({ loading: true, error: null });
		try {
			const result = await getAppointments(get().query);
			set({ data: result.data, total: result.total, loading: false });
		} catch {
			set({ error: "Error al cargar las citas", loading: false });
		}
	},
}));
