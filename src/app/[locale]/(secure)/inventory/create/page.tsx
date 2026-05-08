import InventoryForm from "@/components/page/InventoryForm";

export default function CreateInventoryPage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nuevo cliente</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear una entrada o salida de lotes en el
					inventario.
				</p>
			</div>
			<InventoryForm mode="create" />
		</div>
	);
}
