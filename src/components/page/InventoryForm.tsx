"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";

import {
	useCreateInventory,
	useUpdateInventory,
} from "@/lib/api/hooks/inventory.hook";
import { useAllProducts } from "@/lib/api/hooks/product.hook";
import { useAllProviders } from "@/lib/api/hooks/providers.hook";
import type { MOVEMENT_TYPE } from "@/lib/api/inventory";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "../ui/select";

// ─── Types ────────────────────────────────────────────────────────────────────

interface InventoryFormProps {
	mode: "create" | "edit";
	inventoryId?: string;
	defaultValues?: {
		providerId?: string;
		productId?: string;
		movementType?: MOVEMENT_TYPE;
		quantity?: number;
		purchasePrice?: number;
		salePrice?: number;
	};
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function InventoryForm({
	mode,
	inventoryId,
	defaultValues,
}: InventoryFormProps) {
	const router = useRouter();

	const [productId, setProductId] = useState<string>("");
	const [providerId, setProviderId] = useState<string>("");

	const [movementType, setMovementType] = useState<MOVEMENT_TYPE>("ENTRY");

	const [quantity, setQuantity] = useState(defaultValues?.quantity ?? 0);

	const [purchasePrice, setPurchasePrice] = useState(
		defaultValues?.purchasePrice ?? "",
	);

	const [salePrice, setSalePrice] = useState(defaultValues?.salePrice ?? "");

	const [formError, setFormError] = useState<string | null>(null);

	const { data: allProducts, isLoading: productsLoading } = useAllProducts();
	const { data: allProviders, isLoading: providersLoading } = useAllProviders();

	const allMovementTypes: { id: MOVEMENT_TYPE; name: string }[] = [
		{ id: "ENTRY", name: "Entrada" },
		{ id: "EXIT", name: "Salida" },
	];
	const createMutation = useCreateInventory();

	const updateMutation = useUpdateInventory(inventoryId ?? "");

	const isPending = createMutation.isPending || updateMutation.isPending;

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setFormError(null);
		console.table({
			productId,
			providerId,
			quantity,
			purchasePrice: Number(purchasePrice),
			salePrice: Number(salePrice),
			movementType,
		});

		if (mode === "create") {
			createMutation.mutate(
				{
					productId,
					providerId,
					quantity,
					purchasePrice: Number(purchasePrice),
					salePrice: Number(salePrice),
					movementType,
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: (s) => {
						console.error("Error creating inventory:", s);
						setFormError("Error al crear el inventario. Inténtalo de nuevo.");
					},
				},
			);
		} else {
			updateMutation.mutate(
				{
					quantity,
					purchasePrice: Number(purchasePrice),
					salePrice: Number(salePrice),
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: () =>
						setFormError(
							"Error al actualizar el inventario. Inténtalo de nuevo.",
						),
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Producto */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="productId" className="text-sm font-medium">
					Producto
				</label>
				<Select
					value={productId}
					onValueChange={(v) => setProductId(v ?? "")}
					disabled={isPending || productsLoading || mode === "edit"}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Seleccionar producto">
							{productId
								? (allProducts.find((p) => p.id === productId)?.name ??
									"Seleccionar producto")
								: "Seleccionar producto"}
						</SelectValue>
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Productos</SelectLabel>
							{productsLoading ? (
								<SelectItem value="loading" disabled>
									Cargando productos…
								</SelectItem>
							) : allProducts.length === 0 ? (
								<SelectItem value="empty" disabled>
									Sin productos
								</SelectItem>
							) : (
								allProducts.map((p) => (
									<SelectItem key={p.id} value={p.id}>
										{p.name}
									</SelectItem>
								))
							)}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			{/* Proveedor */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="providerId" className="text-sm font-medium">
					Proveedor
				</label>
				<Select
					value={providerId}
					onValueChange={(v) => setProviderId(v ?? "")}
					disabled={isPending || providersLoading || mode === "edit"}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Seleccionar proveedor">
							{providerId
								? (allProviders.find((p) => p.id === providerId)?.name ??
									"Seleccionar proveedor")
								: "Seleccionar proveedor"}
						</SelectValue>
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Proveedores</SelectLabel>
							{providersLoading ? (
								<SelectItem value="loading" disabled>
									Cargando proveedores…
								</SelectItem>
							) : allProviders.length === 0 ? (
								<SelectItem value="empty" disabled>
									Sin proveedores
								</SelectItem>
							) : (
								allProviders.map((p) => (
									<SelectItem key={p.id} value={p.id}>
										{p.name}
									</SelectItem>
								))
							)}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			{/*Tipo de movimiento*/}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="movementType" className="text-sm font-medium">
					Tipo de movimiento
				</label>
				<Select
					value={movementType}
					onValueChange={(v) =>
						setMovementType((v as MOVEMENT_TYPE) ?? "ENTRY")
					}
					disabled={isPending || mode === "edit"}
				>
					<SelectTrigger className="w-full">
						<SelectValue placeholder="Seleccionar tipo de movimiento">
							{movementType
								? (allMovementTypes.find((m) => m.id === movementType)?.name ??
									"Seleccionar tipo de movimiento")
								: "Seleccionar tipo de movimiento"}
						</SelectValue>
					</SelectTrigger>
					<SelectContent>
						<SelectGroup>
							<SelectLabel>Tipos de movimiento</SelectLabel>
							{allMovementTypes.map((m) => (
								<SelectItem key={m.id} value={m.id}>
									{m.name}
								</SelectItem>
							))}
						</SelectGroup>
					</SelectContent>
				</Select>
			</div>

			{/* Cantidad */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="quantity" className="text-sm font-medium">
					Cantidad
				</label>
				<Input
					id="quantity"
					type="number"
					min={0}
					value={quantity}
					onChange={(e) => setQuantity(Number(e.target.value))}
					disabled={isPending || (mode !== "edit" && mode !== "create")}
				/>
			</div>

			{/* Precio de compra */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="purchasePrice" className="text-sm font-medium">
					Precio de compra
				</label>
				<Input
					id="purchasePrice"
					type="number"
					min={0}
					step="0.01"
					value={purchasePrice}
					onChange={(e) => setPurchasePrice(e.target.value)}
					disabled={isPending || (mode !== "edit" && mode !== "create")}
				/>
			</div>

			{/* Precio de venta */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="salePrice" className="text-sm font-medium">
					Precio de venta
				</label>
				<Input
					id="salePrice"
					type="number"
					min={0}
					step="0.01"
					value={salePrice}
					onChange={(e) => setSalePrice(e.target.value)}
					disabled={isPending || (mode !== "edit" && mode !== "create")}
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
							? "Crear inventario"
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
