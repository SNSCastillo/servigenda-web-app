import api from "./axios";

export interface Product {
	id: string;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
	lastPurchasePrice?: number;
	lastSalePrice?: number;
	stock: number;
}

export interface CreateProductPayload {
	name: string;
	description?: string;
	lastPurchasePrice?: number;
	lastSalePrice?: number;
	stock?: number;
}

export type UpdateProductPayload = Partial<CreateProductPayload>;

export async function createProduct(
	product: CreateProductPayload,
): Promise<Product> {
	const { data } = await api.post<Product>("/products", product);
	return data;
}

export async function updateProduct(id: string, product: UpdateProductPayload) {
	const { data } = await api.put<Product>(`/products/${id}`, product);
	return data;
}

export async function getAllProducts(): Promise<Product[]> {
	const { data } = await api.get<Product[]>("/products/list");
	return data;
}
export async function getProduct(id: string): Promise<Product> {
	const { data } = await api.get<Product>(`/products/${id}`);
	return data;
}
