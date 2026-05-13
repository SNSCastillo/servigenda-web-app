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

export interface CreateProviderPayload {
	name: string;
	description?: string;
}

export type UpdateProviderPayload = Partial<CreateProviderPayload>;

export async function getAllProviders(): Promise<Provider[]> {
	const { data } = await api.get<Provider[]>("/providers/list");
	return data;
}
export async function createProvider(provider: CreateProviderPayload) {
	const { data } = await api.post<Provider>("/providers", provider);
	return data;
}

export async function updateProvider(
	id: string,
	provider: UpdateProviderPayload,
) {
	const { data } = await api.put<Provider>(`/providers/${id}`, provider);
	return data;
}

export async function getProvider(id: string) {
	const { data } = await api.get<Provider>(`/providers/${id}`);
	return data;
}
