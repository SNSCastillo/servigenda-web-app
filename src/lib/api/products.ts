import api from "./axios";

export interface Product {
	id: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
	lastPurchasePrice: string;
	lastSalePrice: string;
}

export async function getAllProducts(): Promise<Product[]> {
	const { data } = await api.get<Product[]>("/products/list");
	return data;
}
