import { useQuery } from "@tanstack/react-query";
import { getUsers, type UsersQuery } from "../users";

// ─── useClients ─────────────────────────────────────────────────────────────
export function useUsers(query?: UsersQuery) {
	const { data, isLoading, error } = useQuery({
		queryKey: ["users", query],
		queryFn: () => getUsers(query),
	});

	return {
		data: data?.data ?? [],
		total: data?.total ?? 0,
		isLoading,
		error: error ? "Error al cargar los usuarios" : null,
	};
}
