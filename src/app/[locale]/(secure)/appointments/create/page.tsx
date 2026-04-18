import AppointmentForm from "@/components/page/AppointmentForm";

export default function CreateAppointmentPage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nueva cita</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear una nueva cita.
				</p>
			</div>
			<AppointmentForm mode="create" />
		</div>
	);
}
