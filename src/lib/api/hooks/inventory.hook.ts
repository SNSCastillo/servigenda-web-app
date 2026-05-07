"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createInventory,
	getInventory,
	type InventoryQuery,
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

// ─── useInventory ──────────────────────────────────────────────────────────────

export function useInventory(query?: InventoryQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["inventory", query],
		queryFn: () => getInventory(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los servicios" : null,
	};
}

// ─── useAllInventory ──────────────────────────────────────────────────────────

// ─── useUpdateInventory ────────────────────────────────────────────────────────
