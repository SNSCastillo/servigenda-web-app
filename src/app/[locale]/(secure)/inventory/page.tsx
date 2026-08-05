"use client";

import Link from "next/link";
import { useMemo } from "react";
import { FiEdit2, FiEye, FiPlus, FiSearch } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loading";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Text } from "@/components/ui/text";
import { useInventories } from "@/lib/api/hooks/inventory.hook";
import type { InventoryOrderBy, MOVEMENT_TYPE } from "@/lib/api/inventory";
import { useInventoryStore } from "@/lib/stores/inventory.store";

const MOVEMENT_TYPE_LABEL: Record<MOVEMENT_TYPE, string> = {
	ENTRY: "Entrada",
	EXIT: "Salida",
};

const MOVEMENT_TYPE_VARIANT: Record<MOVEMENT_TYPE, "green" | "red"> = {
	ENTRY: "green",
	EXIT: "red",
};

export default function InventoryPage() {
	const { query, setQuery } = useInventoryStore();

	const { data, total, isLoading, error } = useInventories(query);

	const { page, limit, orderBy, order, search } = query;
	const totalPages = Math.max(1, Math.ceil(total / limit));

	function handleSearch(value: string) {
		setQuery({ search: value || undefined });
	}

	function handleSort(key: InventoryOrderBy) {
		if (key === orderBy) {
			setQuery({ order: order === "ASC" ? "DESC" : "ASC" });
		} else {
			setQuery({ orderBy: key, order: "ASC" });
		}
	}

	function getSortIcon(key: InventoryOrderBy) {
		if (key !== orderBy) return <span className="ml-1 opacity-30">↕</span>;
		return <span className="ml-1">{order === "ASC" ? "↑" : "↓"}</span>;
	}

	const pageNumbers = useMemo(() => {
		const range: (number | "ellipsis")[] = [];
		if (totalPages <= 7) {
			for (let i = 1; i <= totalPages; i++) range.push(i);
		} else {
			range.push(1);
			if (page > 3) range.push("ellipsis");
			const start = Math.max(2, page - 1);
			const end = Math.min(totalPages - 1, page + 1);
			for (let i = start; i <= end; i++) range.push(i);
			if (page < totalPages - 2) range.push("ellipsis");
			range.push(totalPages);
		}
		return range;
	}, [totalPages, page]);

	return (
		<div className="flex flex-col gap-4 p-4">
			{/* Toolbar */}
			<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
				<div className="flex flex-col gap-2 sm:flex-row sm:items-center">
					<Text textVariant="heading.h3" className="items-center">
						Inventario
					</Text>
					<div className="relative w-full max-w-xs">
						<FiSearch
							className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground"
							size={14}
						/>
						<Input
							type="search"
							placeholder="Buscar producto…"
							value={search ?? ""}
							onChange={(e) => handleSearch(e.target.value)}
							className="pl-8 rounded-md"
							aria-label="Buscar productos por nombre"
						/>
					</div>
				</div>
				<div className="flex flex-wrap gap-2">
					<Link href="/inventory/provider/create">
						<Button>
							<FiPlus data-icon="inline-start" />
							Registrar proveedor
						</Button>
					</Link>
					<Link href="/inventory/product/create">
						<Button>
							<FiPlus data-icon="inline-start" />
							Registrar producto
						</Button>
					</Link>
					<Link href="/inventory/create">
						<Button>
							<FiPlus data-icon="inline-start" />
							Registrar lote
						</Button>
					</Link>
				</div>
			</div>

			{/* Error */}
			{error && (
				<p className="text-sm text-destructive" role="alert">
					{error}
				</p>
			)}

			{/* Table */}
			<div>
				<Table className="">
					<TableHeader className="bg-secondary rounded-b-md">
						<TableRow>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("productName")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Producto
									{getSortIcon("productName")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("quantity")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Cantidad
									{getSortIcon("quantity")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("purchasePrice")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Precio de compra
									{getSortIcon("purchasePrice")}
								</Button>
							</TableHead>
							<TableHead className="w-65">
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("salePrice")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Precio de venta
									{getSortIcon("salePrice")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("providerName")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Proveedor
									{getSortIcon("providerName")}
								</Button>
							</TableHead>
							<TableHead className="w-65">
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("movementType")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Tipo de movimiento
									{getSortIcon("movementType")}
								</Button>
							</TableHead>
							<TableHead className="w-65">
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("receivedAt")}
									className="flex font-medium hover:text-foreground"
								>
									Registrado el
									{getSortIcon("receivedAt")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("createdAt")}
									className="flex font-medium hover:text-foreground"
								>
									Creado el
									{getSortIcon("createdAt")}
								</Button>
							</TableHead>
							<TableHead className="text-right">Acciones</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableRow>
								<TableCell
									colSpan={9}
									className="py-10 text-center text-muted-foreground"
								>
									<Loading
										size="lg"
										variant="primary"
										text="Cargando registros..."
									/>
								</TableCell>
							</TableRow>
						) : data.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={9}
									className="py-10 text-center text-muted-foreground"
								>
									No se encontraron registros
								</TableCell>
							</TableRow>
						) : (
							(data || []).map((lote) => (
								<TableRow key={lote.id}>
									<TableCell>{lote?.product?.name || "-"}</TableCell>
									<TableCell>{lote.quantity || "-"}</TableCell>
									<TableCell>{lote.purchasePrice || "-"}</TableCell>
									<TableCell>{lote.salePrice || "-"}</TableCell>
									<TableCell>{lote?.provider?.name || "-"}</TableCell>
									<TableCell>
										<Badge variant={MOVEMENT_TYPE_VARIANT[lote.movementType]}>
											{MOVEMENT_TYPE_LABEL[lote.movementType]}
										</Badge>
									</TableCell>
									<TableCell>
										{new Date(lote.receivedAt).toLocaleString("es-ES", {
											dateStyle: "medium",
											timeStyle: "short",
										})}
									</TableCell>
									<TableCell>
										{new Date(lote.createdAt).toLocaleString("es-ES", {
											dateStyle: "medium",
											timeStyle: "short",
										})}
									</TableCell>

									<TableCell className="text-right">
										<Link href={`/inventory/${lote.id}/view`}>
											<Button
												variant="ghost"
												size="icon"
												aria-label={`Ver inventario ${lote.id}`}
											>
												<FiEye />
											</Button>
										</Link>
										<Link href={`/inventory/${lote.id}/edit`}>
											<Button
												variant="ghost"
												size="icon"
												aria-label={`Editar lote ${lote.id}`}
											>
												<FiEdit2 />
											</Button>
										</Link>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</div>

			{/* Footer */}
			<div className="flex items-center justify-between gap-4">
				<p className="text-muted-foreground text-xs">
					{isLoading
						? "Cargando…"
						: total === 0
							? "Sin resultados"
							: `${total} inventario${total !== 1 ? "s" : ""} en total`}
				</p>

				{totalPages > 1 && (
					<Pagination className="mx-0 w-auto justify-end">
						<PaginationContent>
							<PaginationItem>
								<PaginationPrevious
									text="Anterior"
									onClick={() => setQuery({ page: Math.max(1, page - 1) })}
									aria-disabled={page === 1}
									className={page === 1 ? "pointer-events-none opacity-50" : ""}
								/>
							</PaginationItem>

							{pageNumbers.map((p, i) =>
								p === "ellipsis" ? (
									// biome-ignore lint/suspicious/noArrayIndexKey: posiciones de ellipsis estables
									<PaginationItem key={`ellipsis-${i}`}>
										<PaginationEllipsis />
									</PaginationItem>
								) : (
									<PaginationItem key={p}>
										<PaginationLink
											isActive={p === page}
											onClick={() => setQuery({ page: p })}
										>
											{p}
										</PaginationLink>
									</PaginationItem>
								),
							)}

							<PaginationItem>
								<PaginationNext
									text="Siguiente"
									onClick={() =>
										setQuery({ page: Math.min(totalPages, page + 1) })
									}
									aria-disabled={page === totalPages}
									className={
										page === totalPages ? "pointer-events-none opacity-50" : ""
									}
								/>
							</PaginationItem>
						</PaginationContent>
					</Pagination>
				)}
			</div>
		</div>
	);
}
