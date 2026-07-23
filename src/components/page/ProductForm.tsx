"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	useCreateProduct,
	useUpdateProduct,
} from "@/lib/api/hooks/product.hook";

interface ProductFormProps {
	mode: "create" | "edit";
	productId?: string;
	defaultValues?: {
		name: string;
		description?: string;
		lastPurchasePrice?: number;
		lastSalePrice?: number;
		stock?: number;
	};
}

export function ProductForm({
	mode,
	productId,
	defaultValues,
}: ProductFormProps) {
	const router = useRouter();
	const [name, setName] = useState(defaultValues?.name ?? "");
	const [description, setDescription] = useState(
		defaultValues?.description ?? "",
	);
	const [lastPurchasePrice, setLastPurchasePrice] = useState(
		defaultValues?.lastPurchasePrice ?? 0,
	);
	const [lastSalePrice, setLastSalePrice] = useState(
		defaultValues?.lastSalePrice ?? 0,
	);
	const [stock, setStock] = useState(defaultValues?.stock ?? 0);

	const [formError, setFormError] = useState<string | null>(null);

	const createMutation = useCreateProduct();
	const updateMutation = useUpdateProduct(productId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setFormError(null);

		if (mode === "create") {
			createMutation.mutate(
				{
					name,
					description,
					lastPurchasePrice,
					lastSalePrice,
					stock,
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: (s) => {
						console.error("Error creating product:", s);
						setFormError("Error al crear el producto. Inténtalo de nuevo.");
					},
				},
			);
		} else {
			updateMutation.mutate(
				{
					name,
					description,
					lastPurchasePrice,
					lastSalePrice,
					stock,
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: () =>
						setFormError(
							"Error al actualizar el producto. Inténtalo de nuevo.",
						),
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Nombre del producto */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="productName" className="text-sm font-medium">
					Nombre del producto{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="productName"
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					required
					className="rounded-md"
				/>
			</div>

			{/* Descripción */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="description" className="text-sm font-medium">
					Descripción
				</label>
				<Input
					id="description"
					type="text"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					className="rounded-md"
				/>
			</div>

			{/* Último precio de compra */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="lastPurchasePrice" className="text-sm font-medium">
					Último precio de compra
				</label>
				<Input
					id="lastPurchasePrice"
					type="number"
					value={lastPurchasePrice}
					onChange={(e) => setLastPurchasePrice(Number(e.target.value))}
					className="rounded-md"
				/>
			</div>

			{/* Último precio de venta */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="lastSalePrice" className="text-sm font-medium">
					Último precio de venta
				</label>
				<Input
					id="lastSalePrice"
					type="number"
					value={lastSalePrice}
					onChange={(e) => setLastSalePrice(Number(e.target.value))}
					className="rounded-md"
				/>
			</div>

			{/* Stock */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="stock" className="text-sm font-medium">
					Stock
				</label>
				<Input
					id="stock"
					type="number"
					value={stock}
					onChange={(e) => setStock(Number(e.target.value))}
					className="rounded-md"
				/>
			</div>

			{/* Error */}
			{formError && (
				<p className="text-sm text-destructive" role="alert">
					{formError}
				</p>
			)}

			{/* Acciones */}
			<div className="flex items-center gap-3">
				<Button type="submit" disabled={isPending}>
					{isPending
						? mode === "create"
							? "Creando…"
							: "Guardando…"
						: mode === "create"
							? "Crear producto"
							: "Guardar cambios"}
				</Button>
				<Link href="/inventory">
					<Button
						type="button"
						variant="ghost"
						disabled={isPending}
						aria-label="Volver al listado"
					>
						<FiArrowLeft />
						Volver
					</Button>
				</Link>
			</div>
		</form>
	);
}
