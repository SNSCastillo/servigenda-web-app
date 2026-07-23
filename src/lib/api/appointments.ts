import api from "./axios";
import type { Client } from "./clients";
import type { Order } from "./types";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AppointmentStatus =
	| "pending"
	| "confirmed"
	| "completed"
	| "cancelled";

export type AppointmentOrderBy = "appointmentDate" | "createdAt" | "status";

export interface AppointmentService {
	id: string;
	name?: string;
	description?: string;
	price?: string;
	isActive?: boolean;
}

export interface Appointment {
	id: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	status: AppointmentStatus;
	appointmentDate: string;
	services: AppointmentService[];
	client: Client | null;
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

export interface CreateAppointmentPayload {
	appointmentDate: string;
	status?: AppointmentStatus;
	services?: string[];
	clientId?: string;
}

export interface Earnings {
	month: string;
	earnings: number;
}

export type UpdateAppointmentPayload = Partial<CreateAppointmentPayload>;

interface AppointmentCompleted {
	fecha: string;
	[serviceName: string]: string | number;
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

export async function getAppointmentCompletedWeek(): Promise<
	AppointmentCompleted[]
> {
	const { data } = await api.get<AppointmentCompleted[]>(
		"/appointments/completed-week",
	);
	return data;
}

export async function getEarningsForYear(): Promise<Earnings[]> {
	const { data } = await api.get<Earnings[]>("/appointments/year-earnings");
	return data;
}

export async function getAppointment(id: string): Promise<Appointment> {
	const { data } = await api.get<Appointment>(`/appointments/${id}`);
	return data;
}

export async function createAppointment(appointment: CreateAppointmentPayload) {
	const { data } = await api.post<Appointment>("/appointments", appointment);
	return data;
}

export async function updateAppointment(
	id: string,
	updates: UpdateAppointmentPayload,
) {
	const { data } = await api.put<Appointment>(`/appointments/${id}`, updates);
	return data;
}

export async function deleteAppointment(id: string) {
	await api.delete(`/appointments/${id}`);
}
