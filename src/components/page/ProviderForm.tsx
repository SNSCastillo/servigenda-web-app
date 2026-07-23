"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	useCreateProvider,
	useUpdateProvider,
} from "@/lib/api/hooks/providers.hook";

interface ProviderFormProps {
	mode: "create" | "edit";
	providerId?: string;
	defaultValues?: {
		name: string;
		description?: string;
	};
}

export function ProviderForm({
	mode,
	providerId,
	defaultValues,
}: ProviderFormProps) {
	const router = useRouter();
	const [name, setName] = useState(defaultValues?.name ?? "");
	const [description, setDescription] = useState(
		defaultValues?.description ?? "",
	);
	const [formError, setFormError] = useState<string | null>(null);

	const createMutation = useCreateProvider();
	const updateMutation = useUpdateProvider(providerId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setFormError(null);

		if (mode === "create") {
			createMutation.mutate(
				{
					name,
					description,
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: () => {
						setFormError("Error al crear el proveedor. Inténtalo de nuevo.");
					},
				},
			);
		} else {
			updateMutation.mutate(
				{
					name,
					description,
				},
				{
					onSuccess: () => router.push("/inventory"),
					onError: () => {
						setFormError(
							"Error al actualizar el proveedor. Inténtalo de nuevo.",
						);
					},
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Nombre del proveedor */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="providerName" className="text-sm font-medium">
					Nombre del proveedor{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="providerName"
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
							? "Crear proveedor"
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
