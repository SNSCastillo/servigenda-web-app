"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { FiDelete, FiEdit2, FiEye, FiPlus, FiSearch } from "react-icons/fi";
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
import { useDeleteService, useServices } from "@/lib/api/hooks/services.hook";
import type { ServiceOrderBy } from "@/lib/api/services";
import { useServicesStore } from "@/lib/stores/services.store";

export default function ServicesPage() {
	const { query, setQuery } = useServicesStore();

	const { data, total, isLoading, error } = useServices(query);
	const deleteMutation = useDeleteService();

	function handleDelete(id: string) {
		if (!window.confirm("¿Seguro que quieres eliminar este servicio?")) return;
		deleteMutation.mutate(id);
	}

	const { page, limit, orderBy, order, search } = query;
	const totalPages = Math.max(1, Math.ceil(total / limit));

	function handleSearch(value: string) {
		setQuery({ search: value || undefined });
	}

	function handleSort(key: ServiceOrderBy) {
		if (key === orderBy) {
			setQuery({ order: order === "ASC" ? "DESC" : "ASC" });
		} else {
			setQuery({ orderBy: key, order: "ASC" });
		}
	}

	function getSortIcon(key: ServiceOrderBy) {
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
			<div className="flex items-center justify-between gap-3">
				<div className="flex gap-2">
					<Text textVariant="heading.h3" className="items-center">
						Servicios
					</Text>
					<div className="relative w-full max-w-xs">
						<FiSearch
							className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground"
							size={14}
						/>
						<Input
							type="search"
							placeholder="Buscar por servicio…"
							value={search ?? ""}
							onChange={(e) => handleSearch(e.target.value)}
							className="pl-8 rounded-md"
							aria-label="Buscar servicios por nombre"
						/>
					</div>
				</div>
				<Link href="/services/create">
					<Button>
						<FiPlus data-icon="inline-start" />
						Nuevo servicio
					</Button>
				</Link>
			</div>

			{/* Error */}
			{error && (
				<p className="text-sm text-destructive" role="alert">
					{error}
				</p>
			)}

			{/* Table */}
			<div>
				<Table>
					<TableHeader className="bg-secondary rounded-b-md">
						<TableRow>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("name")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Nombre
									{getSortIcon("name")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("description")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Descripción
									{getSortIcon("description")}
								</Button>
							</TableHead>
							<TableHead>
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("price")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Precio
									{getSortIcon("price")}
								</Button>
							</TableHead>
							<TableHead className="w-65">
								<Button
									type="button"
									variant="naked"
									onClick={() => handleSort("createdAt")}
									className="flex items-center font-medium hover:text-foreground"
								>
									Creado el
									{getSortIcon("createdAt")}
								</Button>
							</TableHead>
							<TableHead className="w-65">Imagen</TableHead>
							<TableHead className="text-right">Acciones</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{isLoading ? (
							<TableRow>
								<TableCell
									colSpan={5}
									className="py-10 text-center text-muted-foreground"
								>
									<Loading
										size="lg"
										variant="primary"
										text="Cargando servicios..."
									/>
								</TableCell>
							</TableRow>
						) : data.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={5}
									className="py-10 text-center text-muted-foreground"
								>
									No se encontraron servicios
								</TableCell>
							</TableRow>
						) : (
							(data || []).map((service) => (
								<TableRow key={service.id}>
									<TableCell>{service.name}</TableCell>
									<TableCell>{service.description || "-"}</TableCell>
									<TableCell>{service.price || "-"}</TableCell>
									<TableCell>
										{new Date(service.createdAt).toLocaleString("es-ES", {
											dateStyle: "medium",
											timeStyle: "short",
										})}
									</TableCell>
									<TableCell>
										{service.images && service.images.length > 0 ? (
											// Ponemos en circulos uno encima del otro solo para previzualizar, de que hay mas de dos imágenes, si se quiere ver el resto se puede entrar al detalle del servicio
											<div className="flex -space-x-2">
												{service.images.slice(0, 2).map((img, i) => (
													<Image
														key={img.url}
														src={img.url}
														alt={`Imagen ${i + 1} de ${service.name}`}
														width={32}
														height={32}
														className="h-8 w-8 rounded-full border-2 border-background object-cover"
													/>
												))}
												{service.images.length > 2 && (
													<span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background bg-muted text-xs text-muted-foreground">
														+{service.images.length - 2}
													</span>
												)}
											</div>
										) : (
											<span className="text-muted-foreground">Sin imagen</span>
										)}
									</TableCell>

									<TableCell className="text-right">
										<Link href={`/services/${service.id}/view`}>
											<Button
												variant="ghost"
												size="icon"
												aria-label={`Ver servicio ${service.id}`}
											>
												<FiEye />
											</Button>
										</Link>
										<Link href={`/services/${service.id}/edit`}>
											<Button
												variant="ghost"
												size="icon"
												aria-label={`Editar servicio ${service.id}`}
											>
												<FiEdit2 />
											</Button>
										</Link>
										<Button
											variant="destructive"
											size="icon"
											aria-label={`Eliminar servicio ${service.id}`}
											onClick={() => handleDelete(service.id)}
											disabled={deleteMutation.isPending}
										>
											<FiDelete />
										</Button>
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
							: `${total} servicio${total !== 1 ? "s" : ""} en total`}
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
