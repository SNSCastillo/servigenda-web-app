// ─── useAllClients ──────────────────────────────────────────────────────────

import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../products";

export function useAllProducts() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["product", "all"],
		queryFn: getAllProducts,
	});

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar los productos" : null,
	};
}
