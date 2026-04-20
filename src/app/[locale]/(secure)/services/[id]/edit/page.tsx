"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import ServiceForm from "../../../../../../components/page/ServiceForm";
import { useService } from "../../../../../../lib/api/hooks/services.hooks";

export default function EditServicePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { service, isLoading, error } = useService(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">
				Cargando servicio…
			</div>
		);
	}

	if (error || !service) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar servicio</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos del servicio.
				</p>
			</div>
			<ServiceForm
				mode="edit"
				serviceId={id}
				defaultValues={{
					name: service.name,
					price: service.price,
					description: service.description,
				}}
			/>
		</div>
	);
}
