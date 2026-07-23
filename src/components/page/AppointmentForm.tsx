"use client";

import { useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Link, useRouter } from "@/i18n/navigation";
import type { AppointmentStatus } from "@/lib/api/appointments";
import type { ClientOptional } from "@/lib/api/clients";
import {
	useCreateAppointment,
	useUpdateAppointment,
} from "@/lib/api/hooks/appointments.hook";
import { useAllClients } from "@/lib/api/hooks/clients.hook";
import { useAllServices } from "@/lib/api/hooks/services.hook";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "../ui/select";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppointmentFormProps {
	mode: "create" | "edit" | "view";
	appointmentId?: string;
	defaultValues?: {
		appointmentDate?: string;
		status?: AppointmentStatus;
		services?: { id: string }[];
		client?: ClientOptional;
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
	const [clientId, setClientId] = useState(defaultValues?.client?.id ?? "");

	const [status, setStatus] = useState<AppointmentStatus>(
		defaultValues?.status ?? "pending",
	);

	const [selectedServiceIds, setSelectedServiceIds] = useState<Set<string>>(
		() => new Set(defaultValues?.services?.map((s) => s.id) ?? []),
	);
	const [formError, setFormError] = useState<string | null>(null);

	const { data: availableServices, isLoading: servicesLoading } =
		useAllServices();
	const { data: allClients, isLoading: clientsLoading } = useAllClients();
	const createMutation = useCreateAppointment();
	const updateMutation = useUpdateAppointment(appointmentId ?? "");
	const isPending = createMutation.isPending || updateMutation.isPending;
	const isView = mode === "view";

	function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
		if (isView) {
			e.preventDefault();
			return;
		}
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
					clientId: clientId || undefined,
				},
				{
					onSuccess: () => router.push("/appointments"),
					onError: () =>
						setFormError("Error al crear la cita. Inténtalo de nuevo."),
				},
			);
		} else if (mode === "edit") {
			updateMutation.mutate(
				{
					appointmentDate: isoDate,
					status,
					services,
					clientId: clientId || undefined,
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
					onChange={
						isView ? undefined : (e) => setAppointmentDate(e.target.value)
					}
					required
					disabled={isPending || isView}
					aria-required="true"
					readOnly={isView}
					className="rounded-md"
				/>
			</div>

			{/* Estado */}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="status" className="text-sm font-medium">
					Estado
				</label>
				{isView ? (
					<Input
						id="status"
						value={STATUS_OPTIONS.find((o) => o.value === status)?.label ?? ""}
						readOnly
						disabled
						className="rounded-md"
					/>
				) : (
					<Select
						value={status}
						onValueChange={(v) => setStatus(v as AppointmentStatus)}
						disabled={isPending}
					>
						<SelectTrigger className="w-full rounded-md">
							<SelectValue>
								{STATUS_OPTIONS.find((o) => o.value === status)?.label ??
									"Seleccionar estado"}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="rounded-md">
							<SelectGroup>
								<SelectLabel>Estado</SelectLabel>
								{STATUS_OPTIONS.map((opt) => (
									<SelectItem key={opt.value} value={opt.value}>
										{opt.label}
									</SelectItem>
								))}
							</SelectGroup>
						</SelectContent>
					</Select>
				)}
			</div>

			{/*Cliente*/}
			<div className="flex flex-col gap-1.5">
				<label htmlFor="clientId" className="text-sm font-medium">
					Cliente
				</label>
				{isView ? (
					<Input
						id="clientId"
						value={
							clientId
								? (allClients.find((c) => c.id === clientId)?.name ?? "")
								: ""
						}
						readOnly
						disabled
						className="rounded-md"
					/>
				) : (
					<Select
						value={clientId}
						onValueChange={(v) => setClientId(v ?? "")}
						disabled={isPending || clientsLoading}
					>
						<SelectTrigger className="w-full rounded-md">
							<SelectValue placeholder="Seleccionar cliente">
								{clientId
									? (allClients.find((c) => c.id === clientId)?.name ??
										"Seleccionar cliente")
									: "Seleccionar cliente"}
							</SelectValue>
						</SelectTrigger>
						<SelectContent className="rounded-md">
							<SelectGroup>
								<SelectLabel>Clientes</SelectLabel>
								{clientsLoading ? (
									<SelectItem value="loading" disabled>
										Cargando clientes…
									</SelectItem>
								) : allClients.length === 0 ? (
									<SelectItem value="empty" disabled>
										Sin clientes
									</SelectItem>
								) : (
									allClients.map((c) => (
										<SelectItem key={c.id} value={c.id}>
											{c.name}
										</SelectItem>
									))
								)}
							</SelectGroup>
						</SelectContent>
					</Select>
				)}
				{!isView && (
					<Link className="text-blue-600 text-sm" href="/clients/create">
						Agregar
					</Link>
				)}
			</div>

			{/* Servicios */}
			<div className="flex flex-col gap-1.5">
				<span className="text-sm font-medium">Servicios</span>
				{isView ? (
					<ul className="flex flex-col gap-2">
						{availableServices
							.filter((service) => selectedServiceIds.has(service.id))
							.map((service) => (
								<li key={service.id} className="flex items-center gap-2">
									<span>{service.name}</span>
									{service.price && (
										<span className="ml-1 text-muted-foreground">
											({service.price})
										</span>
									)}
								</li>
							))}
					</ul>
				) : servicesLoading || clientsLoading ? (
					<p className="text-sm text-muted-foreground">Cargando servicios…</p>
				) : availableServices.length === 0 ? (
					<p className="text-sm text-muted-foreground">
						No hay servicios disponibles.
					</p>
				) : (
					<ul className="flex flex-col gap-2">
						{(availableServices || []).map((service) => (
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
											({service.price})
										</span>
									)}
								</label>
							</li>
						))}
					</ul>
				)}
				{!isView && (
					<Link className="text-blue-600 text-sm" href="/services/create">
						Agregar
					</Link>
				)}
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
							href={
								appointmentId
									? `/appointments/${appointmentId}/edit`
									: "/appointments"
							}
						>
							<Button type="button" variant="default" aria-label="Editar cita">
								Editar
							</Button>
						</Link>
						<Link href="/appointments">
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
					</>
				)}
			</div>
		</form>
	);
}
