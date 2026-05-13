"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { ProductForm } from "@/components/page/ProductForm";
import { useProduct } from "@/lib/api/hooks/product.hook";

export default function EditProductPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { data: product, isLoading, error } = useProduct(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">
				Cargando producto…
			</div>
		);
	}

	if (error || !product) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar producto</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos del producto.
				</p>
			</div>
			<ProductForm
				mode="edit"
				productId={id}
				defaultValues={{
					name: product.name,
					description: product.description ?? undefined,
					lastPurchasePrice: product.lastPurchasePrice ?? undefined,
					lastSalePrice: product.lastSalePrice ?? undefined,
					stock: product.stock ?? undefined,
				}}
			/>
		</div>
	);
}
