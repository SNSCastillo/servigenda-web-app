import type { Order } from "@/constant";
import api from "./axios";

export type MOVEMENT_TYPE = "ENTRY" | "EXIT";

export type InventoryOrderBy =
	| "createdAt"
	| "quantity"
	| "purchasePrice"
	| "salePrice"
	| "movementType"
	| "receivedAt"
	| "productName"
	| "providerName";

export interface Product {
	id: string;
	name: string;
}

export interface Provider {
	id: string;
	name: string;
}

export interface Inventory {
	id: string;
	createdAt: string;
	product: Product;
	provider: Provider;
	quantity: number;
	purchasePrice?: number;
	salePrice?: number | null;
	movementType: MOVEMENT_TYPE;
	receivedAt: string;
}

export interface InventoryQuery {
	search?: string;
	createdAt?: string;
	productName?: string;
	providerName?: string;
	productId?: string;
	providerId?: string;
	quantity?: number;
	receivedAt?: string;
	purchasePrice?: number;
	salePrice?: number | null;
	movementType?: MOVEMENT_TYPE;
	orderBy?: InventoryOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}

export interface CreateInventoryPayload {
	productId: string;
	providerId: string;
	quantity: number;
	purchasePrice?: number;
	salePrice?: number | null;
	movementType: MOVEMENT_TYPE;
	receivedAt?: string;
}

export interface PaginatedInventory {
	data: Inventory[];
	total: number;
	page: number;
	limit: number;
}

export type UpdateInventoryPayload = Partial<CreateInventoryPayload>;

export async function createInventory(inventory: CreateInventoryPayload) {
	const { data } = await api.post<Inventory>("/inventory", inventory);
	return data;
}

export async function updateInventory(
	id: string,
	inventory: UpdateInventoryPayload,
) {
	const { data } = await api.put<Inventory>(`/inventory/${id}`, inventory);
	return data;
}

export async function getInventory(
	params?: InventoryQuery,
): Promise<PaginatedInventory> {
	const { data } = await api.get<PaginatedInventory>("/inventory", { params });
	return data;
}

export async function getLowStockInventory(threshold: number): Promise<number> {
	const { data } = await api.get<number>("/inventory/low-stock", {
		params: { threshold },
	});
	return data;
}

export async function getAllInventory(): Promise<Inventory[]> {
	const { data } = await api.get<Inventory[]>("/inventory/list");
	return data;
}

export async function getInventoryById(id: string): Promise<Inventory> {
	const { data } = await api.get<Inventory>(`/inventory/${id}`);
	return data;
}

// NOTE: No se puede eliminar un registro del inventario
