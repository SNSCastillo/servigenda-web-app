// ─── useAllProviders ──────────────────────────────────────────────────────────

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createProvider,
	getAllProviders,
	getProvider,
	type UpdateProviderPayload,
	updateProvider,
} from "../providers";

export function useAllProviders() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["provider", "all"],
		queryFn: getAllProviders,
	});

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar los proveedores" : null,
	};
}

// ─── useProvider ─────────────────────────────────────────────────────────────
export function useProvider(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["provider", id],
		queryFn: () => getProvider(id),
	});

	return {
		data,
		isLoading,
		error: error ? "Error al cargar el proveedor" : null,
	};
}

// ─── useCreateProvider ────────────────────────────────────────────────────────
export function useCreateProvider() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createProvider,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["provider"] });
		},
	});
}

// ─── useUpdateProvider ────────────────────────────────────────────────────────
export function useUpdateProvider(providerId: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: UpdateProviderPayload) =>
			updateProvider(providerId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["provider"] });
		},
	});
}
