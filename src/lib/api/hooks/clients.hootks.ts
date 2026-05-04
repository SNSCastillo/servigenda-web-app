"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	type ClientsQuery,
	createClient,
	deleteClient,
	getAllClients,
	getClient,
	getClients,
	updateClient,
} from "../clients";

// ─── useCreateClient ─────────────────────────────────────────────────────────

export function useCreateClient() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createClient,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["clients"] });
		},
	});
}

// ─── useClients ─────────────────────────────────────────────────────────────
export function useClients(query?: ClientsQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["clients", query],
		queryFn: () => getClients(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los clientes" : null,
	};
}

// ─── useAllClients ──────────────────────────────────────────────────────────

export function useAllClients() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["clients", "all"],
		queryFn: getAllClients,
	});

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar los servicios" : null,
	};
}

// ─── useClient ──────────────────────────────────────────────────────────────

export function useClient(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["clients", id],
		queryFn: () => getClient(id),
	});

	return {
		client: data ?? null,
		isLoading,
		error: error ? "Error al cargar el cliente" : null,
	};
}

// ─── useDeleteClient ─────────────────────────────────────────────────────────

export function useDeleteClient() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteClient,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["clients"] });
		},
	});
}

// ─── useUpdateClient ────────────────────────────────────────────────────────

export function useUpdateClient(clientId: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: { name?: string; email?: string; telephone?: string }) =>
			updateClient(clientId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["clients"] });
		},
	});
}
