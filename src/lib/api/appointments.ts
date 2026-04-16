import api from "./axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AppointmentStatus =
	| "pending"
	| "confirmed"
	| "completed"
	| "cancelled";

export type AppointmentOrderBy = "appointmentDate" | "createdAt" | "status";
export type Order = "ASC" | "DESC";

export interface AppointmentService {
	id: string;
	name: string;
	description?: string;
	price: string;
	isActive: boolean;
}

export interface Appointment {
	id: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	status: AppointmentStatus;
	appointmentDate: string;
	services: AppointmentService[];
	group: null | { id: string; name: string };
}

export interface PaginatedAppointments {
	data: Appointment[];
	total: number;
	page: number;
	limit: number;
}

export interface AppointmentsQuery {
	search?: string;
	status?: AppointmentStatus;
	appointmentDate?: string;
	orderBy?: AppointmentOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}

// ─── API call ─────────────────────────────────────────────────────────────────

export async function getAppointments(
	params: AppointmentsQuery,
): Promise<PaginatedAppointments> {
	const { data } = await api.get<PaginatedAppointments>("/appointments", {
		params,
	});
	return data;
}
