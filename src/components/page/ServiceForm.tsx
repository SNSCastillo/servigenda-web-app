"use client";

import Image from "next/image";
import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import {
	useCreateService,
	useUpdateService,
} from "@/lib/api/hooks/services.hook";
import { Textarea } from "../ui/textarea";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ServiceFormProps {
	mode: "create" | "edit" | "view";
	serviceId?: string;
	defaultValues?: {
		name?: string;
		description?: string;
		price?: number;
		images?: {
			url: string;
			originalName: string;
			mimeType: string;
		}[];
	};
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function ServiceForm({
	mode,
	serviceId,
	defaultValues,
}: ServiceFormProps) {
	const router = useRouter();
	const [name, setName] = useState(defaultValues?.name ?? "");
	const [description, setDescription] = useState(
		defaultValues?.description ?? "",
	);
	const [price, setPrice] = useState<number | "">(defaultValues?.price ?? "");

	const [images, setImages] = useState<
		{
			file: File;
			preview: string;
			id: string;
		}[]
	>(
		defaultValues?.images?.map((img) => ({
			file: new File([], img.originalName),
			preview: img.url,
			id: crypto.randomUUID(),
		})) ?? [],
	);

	const [formError, setFormError] = useState<string | null>(null);

	const createMutation = useCreateService();
	const updateMutation = useUpdateService(serviceId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;

	const isView = mode === "view";

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		const formData = new FormData();

		images.forEach((img) => {
			formData.append("images", img.file);
		});

		formData.append("name", name);
		formData.append("description", description);
		formData.append("price", String(price));

		if (isView) {
			e.preventDefault();
			return;
		}
		e.preventDefault();
		setFormError(null);
		if (mode === "create") {
			createMutation.mutate(formData, {
				onSuccess: () => router.push("/services"),
				onError: () =>
					setFormError("Error al crear el servicio. Inténtalo de nuevo."),
			});
		} else if (mode === "edit") {
			updateMutation.mutate(formData, {
				onSuccess: () => router.push("/services"),
				onError: () =>
					setFormError("Error al actualizar el servicio. Inténtalo de nuevo."),
			});
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Nombre del servicio */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="serviceName" className="text-sm font-medium">
					Nombre del servicio{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="serviceName"
					type="text"
					value={name}
					onChange={isView ? undefined : (e) => setName(e.target.value)}
					required
					readOnly={isView}
					disabled={isView}
					className="rounded-md"
				/>
			</div>

			{/* Descripción */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="description" className="text-sm font-medium">
					Descripción
				</label>
				<Textarea
					id="description"
					value={description}
					onChange={isView ? undefined : (e) => setDescription(e.target.value)}
					readOnly={isView}
					disabled={isView}
					className="rounded-md"
				/>
			</div>

			{/* Precio */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="price" className="text-sm font-medium">
					Precio
				</label>
				<Input
					id="price"
					type="number"
					min="0"
					step="0.01"
					value={price}
					onChange={
						isView
							? undefined
							: (e) =>
									setPrice(e.target.value === "" ? "" : Number(e.target.value))
					}
					readOnly={isView}
					disabled={isView}
					className="rounded-md"
				/>
			</div>

			{/* Imágenes */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="image-upload" className="text-sm font-medium">
					Cargar imágenes
				</label>
				<div className="grid grid-cols-3 gap-3">
					{/* slots existentes */}
					{images.map((img) => (
						<div
							key={img.id}
							className="relative aspect-square overflow-hidden rounded-xl border border-dotted border-slate-400"
						>
							{/* botón eliminar */}
							{!isView && (
								<Button
									variant="default"
									type="button"
									onClick={() => {
										setImages((prev) => prev.filter((i) => i.id !== img.id));
									}}
									className="absolute right-1 top-1 z-10 rounded-full bg-black/60 text-xs text-white hover:bg-black"
								>
									✕
								</Button>
							)}

							<Image
								src={img.preview}
								width={200}
								height={200}
								alt="preview"
								className="h-full w-full object-cover"
							/>
						</div>
					))}

					{/* slot vacío para subir */}
					<label
						htmlFor="image-upload"
						className="flex aspect-square cursor-pointer items-center justify-center rounded-xl border border-dotted border-slate-400 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
					>
						+
					</label>
					<Input
						id="image-upload"
						type="file"
						multiple
						accept="image/*"
						disabled={isView}
						onChange={(e) => {
							const files = Array.from(e.target.files ?? []);

							const newImages = files.map((file) => ({
								file,
								preview: URL.createObjectURL(file),
								id: crypto.randomUUID(),
							}));

							setImages((prev) => [...prev, ...newImages]);
						}}
						className="hidden rounded-md"
					/>
				</div>
			</div>

			{/* Error */}
			{!isView && formError && (
				<p className="text-sm text-destructive" role="alert">
					{formError}
				</p>
			)}

			{/* Acciones */}
			<div className="flex items-center gap-3">
				{isView ? (
					<>
						<Link
							href={serviceId ? `/services/${serviceId}/edit` : "/services"}
						>
							<Button
								type="button"
								variant="default"
								aria-label="Editar servicio"
							>
								Editar
							</Button>
						</Link>
						<Link href="/services">
							<Button
								type="button"
								variant="ghost"
								aria-label="Volver al listado"
							>
								<FiArrowLeft />
								Volver
							</Button>
						</Link>
					</>
				) : (
					<>
						<Button type="submit" disabled={isPending}>
							{isPending
								? mode === "create"
									? "Creando…"
									: "Guardando…"
								: mode === "create"
									? "Crear servicio"
									: "Guardar cambios"}
						</Button>
						<Link href="/services">
							<Button
								type="button"
								variant="ghost"
								disabled={isPending}
								aria-label="Volver al listado"
							>
								<FiArrowLeft />
								Volver
							</Button>
						</Link>
					</>
				)}
			</div>
		</form>
	);
}
