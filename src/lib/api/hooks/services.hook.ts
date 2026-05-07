"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createService,
	deleteService,
	getAllServices,
	getService,
	getServices,
	type ServicesQuery,
	updateService,
} from "../services";

// ─── useCreateService ────────────────────────────────────────────────────────

export function useCreateService() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createService,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["services"] });
		},
	});
}

// ─── useServices ─────────────────────────────────────────────────────────────

export function useServices(query?: ServicesQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["services", query],
		queryFn: () => getServices(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los servicios" : null,
	};
}

// ─── useService ──────────────────────────────────────────────────────────────

export function useService(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["services", id],
		queryFn: () => getService(id),
	});

	return {
		service: data ?? null,
		isLoading,
		error: error ? "Error al cargar el servicio" : null,
	};
}

// ─── useAllServices ──────────────────────────────────────────────────────────

export function useAllServices() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["services", "all"],
		queryFn: getAllServices,
	});

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar los servicios" : null,
	};
}

// ─── useUpdateService ────────────────────────────────────────────────────────

export function useUpdateService(serviceId: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: {
			name?: string;
			description?: string;
			price?: number;
		}) => updateService(serviceId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["services"] });
		},
	});
}

// ─── useDeleteService ─────────────────────────────────────────────────────────

export function useDeleteService() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteService,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["services"] });
		},
	});
}
