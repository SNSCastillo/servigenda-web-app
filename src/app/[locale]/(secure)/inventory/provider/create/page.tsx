import { ProviderForm } from "@/components/page/ProviderForm";

export default function CreateProviderPage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nuevo proveedor</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear un proveedor.
				</p>
			</div>
			<ProviderForm mode="create" />
		</div>
	);
}
