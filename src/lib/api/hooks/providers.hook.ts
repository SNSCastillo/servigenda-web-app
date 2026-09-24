import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createProvider,
	deleteProvider,
	getAllProviders,
	getProvider,
	getProviders,
	type ProviderQuery,
	type UpdateProviderPayload,
	updateProvider,
} from "../providers";

export function useProviders(query?: ProviderQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["providers", query],
		queryFn: () => getProviders(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los proveedores" : null,
	};
}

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

export function useCreateProvider() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createProvider,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["providers"] });
		},
	});
}

export function useDeleteProvider() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteProvider,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["providers"] });
		},
	});
}

export function useUpdateProvider(providerId: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: UpdateProviderPayload) =>
			updateProvider(providerId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["provider", "providers"] });
		},
	});
}
