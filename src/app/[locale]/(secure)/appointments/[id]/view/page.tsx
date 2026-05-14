"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import AppointmentForm from "../../../../../../components/page/AppointmentForm";
import { useAppointment } from "../../../../../../lib/api/hooks/appointments.hook";

export default function ViewAppointmentPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { appointment, isLoading, error } = useAppointment(id);

	if (isLoading) {
		return (
			<div className="p-4 text-sm text-muted-foreground">Cargando cita…</div>
		);
	}

	if (error || !appointment) {
		notFound();
	}

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Detalle de la cita</h1>
				<p className="text-sm text-muted-foreground">
					Consulta los datos de la cita. Puedes editarla o volver atrás.
				</p>
			</div>
			<AppointmentForm
				mode="view"
				appointmentId={id}
				defaultValues={{
					appointmentDate: appointment.appointmentDate,
					status: appointment.status,
					services: appointment.services,
					client: appointment.client || undefined,
				}}
			/>
		</div>
	);
}
