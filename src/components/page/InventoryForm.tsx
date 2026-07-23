"use client";

import { useEffect, useState } from "react";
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
	mode: "create" | "edit" | "view";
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

	const [productId, setProductId] = useState<string>(
		defaultValues?.productId ?? "",
	);
	const [providerId, setProviderId] = useState<string>(
		defaultValues?.providerId ?? "",
	);
	const [movementType, setMovementType] = useState<MOVEMENT_TYPE>(
		defaultValues?.movementType ?? "ENTRY",
	);
	const [quantity, setQuantity] = useState(defaultValues?.quantity ?? 0);
	const [purchasePrice, setPurchasePrice] = useState(
		defaultValues?.purchasePrice ?? "",
	);
	const [salePrice, setSalePrice] = useState(defaultValues?.salePrice ?? "");
	const isView = mode === "view";

	useEffect(() => {
		if (defaultValues?.productId !== undefined)
			setProductId(defaultValues.productId);
		if (defaultValues?.providerId !== undefined)
			setProviderId(defaultValues.providerId);
		if (defaultValues?.movementType !== undefined)
			setMovementType(defaultValues.movementType);
		if (defaultValues?.quantity !== undefined)
			setQuantity(defaultValues.quantity);
		if (defaultValues?.purchasePrice !== undefined)
			setPurchasePrice(defaultValues.purchasePrice);
		if (defaultValues?.salePrice !== undefined)
			setSalePrice(defaultValues.salePrice);
	}, [
		defaultValues?.productId,
		defaultValues?.providerId,
		defaultValues?.movementType,
		defaultValues?.quantity,
		defaultValues?.purchasePrice,
		defaultValues?.salePrice,
	]);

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
		if (isView) {
			e.preventDefault();
			return;
		}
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
				{isView ? (
					<Input
						id="productId"
						value={
							productId
								? (allProducts.find((p) => p.id === productId)?.name ?? "")
								: ""
						}
						readOnly
						disabled
						className="rounded-md"
					/>
				) : (
					<Select
						value={productId}
						onValueChange={(v) => setProductId(v ?? "")}
						disabled={isPending || productsLoading || mode === "edit"}
					>
						<SelectTrigger className="w-full rounded-md">
							<SelectValue placeholder="Seleccionar producto">
								{productId
									? (allProducts.find((p) => p.id === productId)?.name ??
										"Seleccionar producto")
									: "Seleccionar producto"}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="rounded-md">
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
				)}
			</div>

			{/* Proveedor */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="providerId" className="text-sm font-medium">
					Proveedor
				</label>
				{isView ? (
					<Input
						id="providerId"
						value={
							providerId
								? (allProviders.find((p) => p.id === providerId)?.name ?? "")
								: ""
						}
						readOnly
						disabled
						className="rounded-md"
					/>
				) : (
					<Select
						value={providerId}
						onValueChange={(v) => setProviderId(v ?? "")}
						disabled={isPending || providersLoading || mode === "edit"}
					>
						<SelectTrigger className="w-full rounded-md">
							<SelectValue placeholder="Seleccionar proveedor">
								{providerId
									? (allProviders.find((p) => p.id === providerId)?.name ??
										"Seleccionar proveedor")
									: "Seleccionar proveedor"}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="rounded-md">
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
									(allProviders || []).map((p) => (
										<SelectItem key={p.id} value={p.id}>
											{p.name}
										</SelectItem>
									))
								)}
							</SelectGroup>
						</SelectContent>
					</Select>
				)}
			</div>

			{/*Tipo de movimiento*/}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="movementType" className="text-sm font-medium">
					Tipo de movimiento
				</label>
				{isView ? (
					<Input
						id="movementType"
						value={
							movementType
								? (allMovementTypes.find((m) => m.id === movementType)?.name ??
									"")
								: ""
						}
						readOnly
						disabled
						className="rounded-md"
					/>
				) : (
					<Select
						value={movementType}
						onValueChange={(v) =>
							setMovementType((v as MOVEMENT_TYPE) ?? "ENTRY")
						}
						disabled={isPending || mode === "edit"}
					>
						<SelectTrigger className="w-full rounded-md">
							<SelectValue placeholder="Seleccionar tipo de movimiento">
								{movementType
									? (allMovementTypes.find((m) => m.id === movementType)
											?.name ?? "Seleccionar tipo de movimiento")
									: "Seleccionar tipo de movimiento"}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="rounded-md">
							<SelectGroup>
								<SelectLabel>Tipos de movimiento</SelectLabel>
								{(allMovementTypes || []).map((m) => (
									<SelectItem key={m.id} value={m.id}>
										{m.name}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				)}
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
					onChange={
						isView ? undefined : (e) => setQuantity(Number(e.target.value))
					}
					readOnly={isView}
					disabled={isPending || isView}
					className="rounded-md"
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
					onChange={
						isView ? undefined : (e) => setPurchasePrice(e.target.value)
					}
					readOnly={isView}
					disabled={isPending || isView}
					className="rounded-md"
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
					onChange={isView ? undefined : (e) => setSalePrice(e.target.value)}
					readOnly={isView}
					disabled={isPending || isView}
					className="rounded-md"
				/>
			</div>

			{/* Error */}
			{!isView && formError && (
				<p className="text-sm text-destructive" role="alert">
					{formError}
				</p>
			)}

			{/* Acciones */}
			<div className="flex items-center gap-3">
				{isView ? (
					<>
						<Link
							href={
								inventoryId ? `/inventory/${inventoryId}/edit` : "/inventory"
							}
						>
							<Button
								type="button"
								variant="default"
								aria-label="Editar inventario"
							>
								Editar
							</Button>
						</Link>

						<Link href="/inventory">
							<Button
								type="button"
								variant="ghost"
								aria-label="Volver al listado"
							>
								<FiArrowLeft />
								Volver
							</Button>
						</Link>
					</>
				) : (
					<>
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
					</>
				)}
			</div>
		</form>
	);
}
