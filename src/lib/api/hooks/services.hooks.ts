"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllServices, getServices, type ServicesQuery } from "../services";

// ─── useServices ──────────────────────────────────────────────────────────────

export function useServices(query?: ServicesQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["services", query],
		queryFn: () => getServices(query), // Modificar esto en el back para que acepte los nuevos campos de precio y isActive
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los servicios" : null,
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
