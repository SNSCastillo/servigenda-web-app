"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import { useCreateClient, useUpdateClient } from "@/lib/api/hooks/clients.hook";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ClientFormProps {
	mode: "create" | "edit" | "view";
	clientId?: string;
	defaultValues?: {
		name?: string;
		email?: string;
		telephone?: string;
	};
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ClientForm({
	mode,
	clientId,
	defaultValues,
}: ClientFormProps) {
	const router = useRouter();
	const [name, setName] = useState(defaultValues?.name ?? "");
	const [telephone, setTelephone] = useState(defaultValues?.telephone ?? "");
	const [email, setEmail] = useState(defaultValues?.email ?? "");

	const [formError, setFormError] = useState<string | null>(null);

	const createMutation = useCreateClient();
	const updateMutation = useUpdateClient(clientId ?? "");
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
					email,
					telephone,
				},
				{
					onSuccess: () => router.push("/clients"),
					onError: (s) => {
						console.error("Error creating client:", s);
						setFormError("Error al crear el cliente. Inténtalo de nuevo.");
					},
				},
			);
		} else {
			updateMutation.mutate(
				{
					name,
					telephone,
					email,
				},
				{
					onSuccess: () => router.push("/clients"),
					onError: () =>
						setFormError("Error al actualizar el cliente. Inténtalo de nuevo."),
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Nombre del cliente */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="clientName" className="text-sm font-medium">
					Nombre del cliente{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="clientName"
					type="text"
					value={name}
					onChange={isView ? undefined : (e) => setName(e.target.value)}
					required
					readOnly={isView}
					disabled={isPending || isView}
					className="rounded-md"
				/>
			</div>

			{/* Teléfono */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="telephone" className="text-sm font-medium">
					Teléfono
				</label>
				<Input
					id="telephone"
					type="text"
					value={telephone}
					onChange={isView ? undefined : (e) => setTelephone(e.target.value)}
					readOnly={isView}
					disabled={isPending || isView}
					className="rounded-md"
				/>
			</div>

			{/* Correo electrónico */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="email" className="text-sm font-medium">
					Correo electrónico
				</label>
				<Input
					id="email"
					type="email"
					value={email}
					onChange={isView ? undefined : (e) => setEmail(e.target.value)}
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
						<Link href={clientId ? `/clients/${clientId}/edit` : "/clients"}>
							<Button
								type="button"
								variant="default"
								aria-label="Editar cliente"
							>
								Editar
							</Button>
						</Link>
						<Link href="/clients">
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
									? "Crear cliente"
									: "Guardar cambios"}
						</Button>
						<Link href="/clients">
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
