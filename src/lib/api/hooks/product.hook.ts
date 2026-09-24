import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createProduct,
	getAllProducts,
	getProduct,
	type UpdateProductPayload,
	updateProduct,
} from "../products";

export function useCreateProduct() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createProduct,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["products"] });
		},
	});
}

export function useUpdateProduct(productId: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (data: UpdateProductPayload) => updateProduct(productId, data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["products"] });
		},
	});
}

export function useAllProducts() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["products", "all"],
		queryFn: getAllProducts,
	});

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar los productos" : null,
	};
}

export function useProduct(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["product", id],
		queryFn: () => getProduct(id),
	});

	return {
		data,
		isLoading,
		error: error ? "Error al cargar el producto" : null,
	};
}
