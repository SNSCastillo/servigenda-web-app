"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import type { AppointmentStatus } from "@/lib/api/appointments";
import {
	useCreateAppointment,
	useUpdateAppointment,
} from "@/lib/api/hooks/appointments.hooks";
import { useAllServices } from "@/lib/api/hooks/services.hooks";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppointmentFormProps {
	mode: "create" | "edit";
	appointmentId?: string;
	defaultValues?: {
		appointmentDate?: string;
		status?: AppointmentStatus;
		services?: { id: string }[];
	};
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_OPTIONS: { value: AppointmentStatus; label: string }[] = [
	{ value: "pending", label: "Pendiente" },
	{ value: "confirmed", label: "Confirmada" },
	{ value: "completed", label: "Completada" },
	{ value: "cancelled", label: "Cancelada" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toDatetimeLocal(iso: string): string {
	const d = new Date(iso);
	const pad = (n: number) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AppointmentForm({
	mode,
	appointmentId,
	defaultValues,
}: AppointmentFormProps) {
	const router = useRouter();

	const [appointmentDate, setAppointmentDate] = useState(
		defaultValues?.appointmentDate
			? toDatetimeLocal(defaultValues.appointmentDate)
			: "",
	);
	const [status, setStatus] = useState<AppointmentStatus>(
		defaultValues?.status ?? "pending",
	);
	const [selectedServiceIds, setSelectedServiceIds] = useState<Set<string>>(
		() => new Set(defaultValues?.services?.map((s) => s.id) ?? []),
	);
	const [formError, setFormError] = useState<string | null>(null);

	const { data: availableServices, isLoading: servicesLoading } =
		useAllServices();
	const createMutation = useCreateAppointment();
	const updateMutation = useUpdateAppointment(appointmentId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setFormError(null);

		if (!appointmentDate) {
			setFormError("La fecha de la cita es obligatoria.");
			return;
		}

		const isoDate = new Date(appointmentDate).toISOString();

		const services = [...selectedServiceIds];

		if (mode === "create") {
			createMutation.mutate(
				{
					appointmentDate: isoDate,
					status,
					services,
					group: null,
				},
				{
					onSuccess: () => router.push("/appointments"),
					onError: () =>
						setFormError("Error al crear la cita. Inténtalo de nuevo."),
				},
			);
		} else {
			updateMutation.mutate(
				{
					appointmentDate: isoDate,
					status,
					services,
				},
				{
					onSuccess: () => router.push("/appointments"),
					onError: () =>
						setFormError("Error al actualizar la cita. Inténtalo de nuevo."),
				},
			);
		}
	}

	return (
		<form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-6">
			{/* Fecha */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="appointmentDate" className="text-sm font-medium">
					Fecha de la cita{" "}
					<span className="text-destructive" aria-hidden="true">
						*
					</span>
				</label>
				<Input
					id="appointmentDate"
					type="datetime-local"
					value={appointmentDate}
					onChange={(e) => setAppointmentDate(e.target.value)}
					required
					disabled={isPending}
					aria-required="true"
				/>
			</div>

			{/* Estado */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="status" className="text-sm font-medium">
					Estado
				</label>
				<select
					id="status"
					value={status}
					onChange={(e) => setStatus(e.target.value as AppointmentStatus)}
					disabled={isPending}
					className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
				>
					{STATUS_OPTIONS.map((opt) => (
						<option key={opt.value} value={opt.value}>
							{opt.label}
						</option>
					))}
				</select>
			</div>

			{/* Servicios */}
			<div className="flex flex-col gap-1.5">
				<span className="text-sm font-medium">Servicios</span>
				{servicesLoading ? (
					<p className="text-sm text-muted-foreground">Cargando servicios…</p>
				) : availableServices.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						No hay servicios disponibles.
					</p>
				) : (
					<ul className="flex flex-col gap-2">
						{availableServices.map((service) => (
							<li key={service.id} className="flex items-center gap-2">
								<Checkbox
									id={`service-${service.id}`}
									checked={selectedServiceIds.has(service.id)}
									onCheckedChange={(checked) => {
										setSelectedServiceIds((prev) => {
											const next = new Set(prev);
											if (checked) next.add(service.id);
											else next.delete(service.id);
											return next;
										});
									}}
									disabled={isPending}
								/>
								<label
									htmlFor={`service-${service.id}`}
									className="cursor-pointer text-sm leading-none"
								>
									{service.name}
									{service.price && (
										<span className="ml-1 text-muted-foreground">
											(${service.price})
										</span>
									)}
								</label>
							</li>
						))}
					</ul>
				)}
			</div>
			{/* Error */}
			{formError && (
				<p className="text-sm text-destructive" role="alert">
					{formError}
				</p>
			)}

			{/* Acciones */}
			<div className="flex items-center gap-3">
				<Button type="submit" disabled={isPending}>
					{isPending
						? mode === "create"
							? "Creando…"
							: "Guardando…"
						: mode === "create"
							? "Crear cita"
							: "Guardar cambios"}
				</Button>
				<Link href="/appointments">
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
			</div>
		</form>
	);
}
