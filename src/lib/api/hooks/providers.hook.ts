// ─── useAllProviders ──────────────────────────────────────────────────────────

import { useQuery } from "@tanstack/react-query";
import { getAllProviders } from "../providers";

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
