"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import InventoryForm from "@/components/page/InventoryForm";
import { useInventory } from "@/lib/api/hooks/inventory.hook";

export default function EditInventoryPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { data: inventory, isLoading, error } = useInventory(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">
				Cargando inventario…
			</div>
		);
	}

	if (error || !inventory) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar inventario</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos del inventario.
				</p>
			</div>
			<InventoryForm
				mode="edit"
				inventoryId={id}
				defaultValues={{
					productId: inventory.product.id,
					providerId: inventory.provider.id,
					quantity: inventory.quantity,
					purchasePrice: inventory.purchasePrice,
					salePrice: inventory.salePrice ?? undefined,
					movementType: inventory.movementType,
				}}
			/>
		</div>
	);
}
