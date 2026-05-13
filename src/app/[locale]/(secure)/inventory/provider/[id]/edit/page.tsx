"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { ProviderForm } from "@/components/page/ProviderForm";
import { useProvider } from "@/lib/api/hooks/providers.hook";

export default function EditProviderPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { data: provider, isLoading, error } = useProvider(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">
				Cargando proveedor…
			</div>
		);
	}

	if (error || !provider) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar proveedor</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos del proveedor.
				</p>
			</div>
			<ProviderForm
				mode="edit"
				providerId={id}
				defaultValues={{
					name: provider.name,
					description: provider.description ?? undefined,
				}}
			/>
		</div>
	);
}
