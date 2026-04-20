import ClientForm from "@/components/page/ClientForm";

export default function CreateClientPage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nuevo cliente</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear un nuevo cliente.
				</p>
			</div>
			<ClientForm mode="create" />
		</div>
	);
}
