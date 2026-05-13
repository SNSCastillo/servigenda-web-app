"use client";

import { use } from "react";
import AppointmentForm from "@/components/page/AppointmentForm";
import { Loading } from "@/components/ui/loading";
import { useAppointment } from "@/lib/api/hooks/appointments.hook";

export default function EditAppointmentPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = use(params);
	const { appointment, isLoading, error } = useAppointment(id);

	if (isLoading) {
		return <Loading size="lg" variant="primary" text="Cargando citas..." />;
	}

	if (error || !appointment) {
		return (
			<div className="p-4 text-sm text-destructive" role="alert">
				No se pudo cargar la cita.
			</div>
		);
	}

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
					client: {
						id: appointment?.client?.id,
						isActive: appointment?.client?.isActive,
						isDeleted: appointment.client?.isDeleted,
						createdAt: appointment.client?.createdAt,
						updatedAt: appointment.client?.updatedAt,
						deletedAt: appointment.client?.deletedAt,
						name: appointment?.client?.name,
						email: appointment.client?.email,
						telephone: appointment.client?.telephone,
					},
				}}
			/>
		</div>
	);
}
