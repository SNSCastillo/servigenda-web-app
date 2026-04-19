"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import ClientForm from "@/components/page/ClientForm";
import { useClient } from "@/lib/api/hooks/clients.hootks";

export default function EditClientPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { client, isLoading, error } = useClient(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">Cargando cliente…</div>
		);
	}

	if (error || !client) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar cliente</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos del cliente.
				</p>
			</div>
			<ClientForm
				mode="edit"
				clientId={id}
				defaultValues={{
					name: client.name,
					email: client.email,
					telephone: client.telephone,
				}}
			/>
		</div>
	);
}
