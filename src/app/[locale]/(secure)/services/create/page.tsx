import ServiceForm from "../../../../../components/page/ServiceForm";

export default function CreateServicePage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nuevo servicio</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear un nuevo servicio.
				</p>
			</div>
			<ServiceForm mode="create" />
		</div>
	);
}
