import api from "./axios";

export interface Provider {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
}

export async function getAllProviders(): Promise<Provider[]> {
	const { data } = await api.get<Provider[]>("/providers/list");
	return data;
}
