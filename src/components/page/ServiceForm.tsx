"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import {
	useCreateService,
	useUpdateService,
} from "@/lib/api/hooks/services.hook";
import { Textarea } from "../ui/textarea";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ServiceFormProps {
	mode: "create" | "edit" | "view";
	serviceId?: string;
	defaultValues?: {
		name?: string;
		description?: string;
		price?: number;
	};
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ServiceForm({
	mode,
	serviceId,
	defaultValues,
}: ServiceFormProps) {
	const router = useRouter();
	const [name, setName] = useState(defaultValues?.name ?? "");
	const [description, setDescription] = useState(
		defaultValues?.description ?? "",
	);
	const [price, setPrice] = useState<number | "">(defaultValues?.price ?? "");

	const [formError, setFormError] = useState<string | null>(null);

	const createMutation = useCreateService();
	const updateMutation = useUpdateService(serviceId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;

	const isView = mode === "view";

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		if (isView) {
			e.preventDefault();
			return;
		}
		e.preventDefault();
		setFormError(null);
		if (mode === "create") {
			createMutation.mutate(
				{
					name,
					description,
					price: typeof price === "number" ? price : 0,
				},
				{
					onSuccess: () => router.push("/services"),
					onError: () =>
						setFormError("Error al crear el servicio. Inténtalo de nuevo."),
				},
			);
		} else if (mode === "edit") {
			updateMutation.mutate(
				{
					name,
					description,
					price: typeof price === "number" ? price : 0,
				},
				{
					onSuccess: () => router.push("/services"),
					onError: () =>
						setFormError(
							"Error al actualizar el servicio. Inténtalo de nuevo.",
						),
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Nombre del servicio */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="serviceName" className="text-sm font-medium">
					Nombre del servicio{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="serviceName"
					type="text"
					value={name}
					onChange={isView ? undefined : (e) => setName(e.target.value)}
					required
					readOnly={isView}
					disabled={isView}
				/>
			</div>

			{/* Descripción */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="description" className="text-sm font-medium">
					Descripción
				</label>
				<Textarea
					id="description"
					value={description}
					onChange={isView ? undefined : (e) => setDescription(e.target.value)}
					readOnly={isView}
					disabled={isView}
				/>
			</div>

			{/* Precio */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="price" className="text-sm font-medium">
					Precio
				</label>
				<Input
					id="price"
					type="number"
					min="0"
					step="0.01"
					value={price}
					onChange={
						isView
							? undefined
							: (e) =>
									setPrice(e.target.value === "" ? "" : Number(e.target.value))
					}
					readOnly={isView}
					disabled={isView}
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
							href={serviceId ? `/services/${serviceId}/edit` : "/services"}
						>
							<Button
								type="button"
								variant="default"
								aria-label="Editar servicio"
							>
								Editar
							</Button>
						</Link>
						<Link href="/services">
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
									? "Crear servicio"
									: "Guardar cambios"}
						</Button>
						<Link href="/services">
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
