"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createInventory,
	getAllInventory,
	getInventory,
	getInventoryById,
	getLowStockInventory,
	type InventoryQuery,
	type UpdateInventoryPayload,
	updateInventory,
} from "../inventory";

// ─── useCreateInventory ────────────────────────────────────────────────────────

export function useCreateInventory() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createInventory,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["inventory"] });
		},
	});
}

// ─── useInventories ──────────────────────────────────────────────────────────────

export function useInventories(query?: InventoryQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["inventory", query],
		queryFn: () => getInventory(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los inventarios" : null,
	};
}

// ─── useLowStockInventories ────────────────────────────────────────────────────
export function useLowStockInventories(threshold: number) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["inventory", "low-stock", threshold],
		queryFn: () => getLowStockInventory(threshold),
	});

	return {
		data: data ?? 0,
		isLoading,
		error: error ? "Error al cargar los inventarios con bajo stock" : null,
	};
}

// ─── useUpdateInventory ────────────────────────────────────────────────────────
export function useUpdateInventory(id: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: UpdateInventoryPayload) => updateInventory(id, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["inventory"] });
		},
	});
}

// ─── useInventory ──────────────────────────────────────────────────────────────

export function useInventory(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["inventory", id],
		queryFn: () => getInventoryById(id),
	});

	return {
		data,
		isLoading,
		error: error ? "Error al cargar el inventario" : null,
	};
}

export function useAllInventory() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["inventory"],
		queryFn: () => getAllInventory(),
	});

	return {
		data,
		isLoading,
		error: error ? "Error al cargar lista de inventario" : null,
	};
}
