"use client";

import { use } from "react";
import AppointmentForm from "@/components/page/AppointmentForm";
import { useAppointment } from "@/lib/api/hooks/appointments.hooks";

export default function EditAppointmentPage({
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
		return (
			<div className="p-4 text-sm text-destructive" role="alert">
				No se pudo cargar la cita.
			</div>
		);
	}
	console.log("EditAppointmentPage: appointment =", appointment); // Debug log

	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Editar cita</h1>
				<p className="text-sm text-muted-foreground">
					Modifica los datos de la cita.
				</p>
			</div>
			<AppointmentForm
				mode="edit"
				appointmentId={id}
				defaultValues={{
					appointmentDate: appointment.appointmentDate,
					status: appointment.status,
					services: appointment.services,
				}}
			/>
		</div>
	);
}
