import api from "./axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Service {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
	price?: string;
}

export interface PaginatedServices {
	data: Service[];
	total: number;
	page: number;
	limit: number;
}

export interface ServicesQuery {
	search?: string;
	page?: number;
	limit?: number;
}

// ─── API calls ────────────────────────────────────────────────────────────────

export async function getServices(
	params?: ServicesQuery,
): Promise<PaginatedServices> {
	const { data } = await api.get<PaginatedServices>("/services", { params });
	return data;
}

export async function getAllServices(): Promise<Service[]> {
	const { data } = await api.get<Service[]>("/services");
	return data;
}
