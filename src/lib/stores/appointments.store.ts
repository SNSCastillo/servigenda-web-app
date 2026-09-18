import { create } from "zustand";
import type { Order } from "@/constant";
import type {
	AppointmentOrderBy,
	AppointmentsQuery,
} from "../api/appointments";

type AppointmentsQueryState = Required<
	Pick<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">
> &
	Omit<AppointmentsQuery, "page" | "limit" | "order" | "orderBy">;

interface AppointmentsUIState {
	query: AppointmentsQueryState;
	setQuery: (patch: Partial<AppointmentsQueryState>) => void;
}

export const useAppointmentsStore = create<AppointmentsUIState>((set) => ({
	query: {
		page: 1,
		limit: 10,
		order: "DESC" as Order,
		orderBy: "createdAt" as AppointmentOrderBy,
		search: undefined,
		status: undefined,
		appointmentDate: undefined,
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
