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

const appointmentsQueryKeys = {
	list: (query?: AppointmentsQuery) => ["appointments", "list", query ?? null],
	completedWeek: ["appointments", "completed-week"],
	earningsYear: ["appointments", "year-earnings"],
	detail: (id: string) => ["appointments", "detail", id],
} as const;

export function useCreateAppointment() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: createAppointment,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: appointmentsQueryKeys.list() });
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.completedWeek,
			});
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.earningsYear,
			});
		},
	});
}

export function useAppointmentCompletedWeek() {
	const { data, isLoading, error } = useQuery({
		queryKey: appointmentsQueryKeys.completedWeek,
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
		queryKey: appointmentsQueryKeys.earningsYear,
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

export function useAppointments(query: AppointmentsQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: appointmentsQueryKeys.list(query),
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

export function useAppointment(id: string) {
	const { data, isLoading, error } = useQuery({
		queryKey: appointmentsQueryKeys.detail(id),
		queryFn: () => getAppointment(id),
		enabled: !!id,
	});

	return {
		appointment: data,
		isLoading,
		error: error ? "Error al cargar la cita" : null,
	};
}

export function useUpdateAppointment(id: string) {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (updates: Parameters<typeof updateAppointment>[1]) =>
			updateAppointment(id, updates),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: appointmentsQueryKeys.list() });
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.completedWeek,
			});
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.earningsYear,
			});
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.detail(id),
			});
		},
	});
}

export function useDeleteAppointment() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: deleteAppointment,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: appointmentsQueryKeys.list() });
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.completedWeek,
			});
			queryClient.invalidateQueries({
				queryKey: appointmentsQueryKeys.earningsYear,
			});
		},
	});
}
