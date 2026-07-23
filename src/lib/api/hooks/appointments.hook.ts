"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	type AppointmentsQuery,
	createAppointment,
	deleteAppointment,
	getAppointment,
	getAppointmentCompletedWeek,
	getAppointments,
	getEarningsForYear,
	updateAppointment,
} from "../appointments";

// ─── useCreateAppointment ────────────────────────────────────────────────────

export function useCreateAppointment() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createAppointment,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["appointments"] });
		},
	});
}

// --- useAppointmentsCompletedWeek --------------------------------------------
export function useAppointmentCompletedWeek() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["/appointments/completed-week"],
		queryFn: () => getAppointmentCompletedWeek(),
	});

	if (error) {
		console.error("useAppointmentCompletedWeek error:", error);
	}

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar las datos" : null,
	};
}

export function useEarningsForYear() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["/appointments/year-earnings"],
		queryFn: () => getEarningsForYear(),
	});

	if (error) {
		console.error("year-earnings error:", error);
	}

	return {
		data: data ?? [],
		isLoading,
		error: error ? "Error al cargar las datos" : null,
	};
}

// ─── useAppointments ─────────────────────────────────────────────────────────

export function useAppointments(query: AppointmentsQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["appointments", query],
		queryFn: () => getAppointments(query),
	});

	if (error) {
		console.error("useAppointments error:", error);
	}

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar las citas" : null,
	};
}

// ─── useAppointment ──────────────────────────────────────────────────────────

export function useAppointment(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["appointment", id],
		queryFn: () => getAppointment(id),
		enabled: !!id,
	});

	return {
		appointment: data,
		isLoading,
		error: error ? "Error al cargar la cita" : null,
	};
}

// ─── useUpdateAppointment ────────────────────────────────────────────────────

export function useUpdateAppointment(id: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (updates: Parameters<typeof updateAppointment>[1]) =>
			updateAppointment(id, updates),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["appointments"] });
			queryClient.invalidateQueries({ queryKey: ["appointment", id] });
		},
	});
}

// ─── useDeleteAppointment ────────────────────────────────────────────────────

export function useDeleteAppointment() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteAppointment,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["appointments"] });
		},
	});
}
