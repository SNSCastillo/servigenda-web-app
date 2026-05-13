import { ProductForm } from "@/components/page/ProductForm";

export default function CreateProductPage() {
	return (
		<div className="flex flex-col gap-6 p-4">
			<div>
				<h1 className="text-xl font-semibold">Nuevo producto</h1>
				<p className="text-sm text-muted-foreground">
					Completa los datos para crear un producto y agregarlo al inventario.
				</p>
			</div>
			<ProductForm mode="create" />
		</div>
	);
}
