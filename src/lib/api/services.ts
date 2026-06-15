import api from "./axios";
import type { Order } from "./types";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ServiceOrderBy = "createdAt" | "name" | "description" | "price";

export interface FileEntity {
	url: string;
	originalName: string;
	mimeType: string;
}
export interface Service {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
	price?: number;
	images?: FileEntity[];
}

export interface PaginatedServices {
	data: Service[];
	total: number;
	page: number;
	limit: number;
}

export interface ServicesQuery {
	search?: string;
	name?: string;
	description?: string;
	price?: number;
	orderBy?: ServiceOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}

export interface CreateServicePayload {
	name: string;
	description?: string;
	price?: number;
	images?: File[];
}

export type UpdateServicePayload = Partial<CreateServicePayload>;

// ─── API calls ────────────────────────────────────────────────────────────────

export async function getServices(
	params?: ServicesQuery,
): Promise<PaginatedServices> {
	const { data } = await api.get<PaginatedServices>("/services", { params });
	return data;
}

export async function getAllServices(): Promise<Service[]> {
	const { data } = await api.get<Service[]>("/services/list");
	return data;
}

export async function getService(id: string): Promise<Service | null> {
	const { data } = await api.get<Service>(`/services/${id}`);
	return data;
}

export async function createService(service: FormData): Promise<Service> {
	const { data } = await api.post<Service>("/services", service, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
}

export async function updateService(id: string, updates: FormData) {
	const { data } = await api.put<Service>(`/services/${id}`, updates, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
}

export async function deleteService(id: string) {
	await api.delete(`/services/${id}`);
}
