"use client";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import { HiUserGroup } from "react-icons/hi";
import { HiCalendarDays } from "react-icons/hi2";
import { MdOutlineInventory } from "react-icons/md";
import { PiEmpty } from "react-icons/pi";
import AreaChartExample from "@/components/layout/AreaChat";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
	useAppointmentCompletedWeek,
	useAppointments,
} from "@/lib/api/hooks/appointments.hook";
import { useClients } from "@/lib/api/hooks/clients.hook";
import {
	useInventories,
	useLowStockInventories,
} from "@/lib/api/hooks/inventory.hook";
import { useAppointmentsStore } from "@/lib/stores/appointments.store";
import { useClientsStore } from "@/lib/stores/clientes.store";
import {
	useInventoryStore,
	useLowStockInventoryQuery,
} from "@/lib/stores/inventory.store";

const data = [
	{
		fecha: "Lun",
		Corte: 12,
		Barba: 5,
	},
	{
		fecha: "Mar",
		Corte: 8,
		Barba: 3,
		Manicure: 4,
	},
];

export default function HomePage() {
	const router = useRouter();
	const { query: queryClients } = useClientsStore();
	const { query: queryAppointments } = useAppointmentsStore();
	const { query: queryInventoy } = useInventoryStore();
	const { threshold } = useLowStockInventoryQuery();

	const { total: totalClients, isLoading: isLoadingClients } =
		useClients(queryClients);
	const { total: totalAppointments, isLoading: isLoadingAppointments } =
		useAppointments(queryAppointments);
	const {
		data: appointmentsCompleted,
		isLoading: isLoadingAppointmentsCompleted,
	} = useAppointmentCompletedWeek();
	const { total: totalInventory, isLoading: isLoadingInventory } =
		useInventories(queryInventoy);

	const { data: lowInventory, isLoading: isLoadingLowInventory } =
		useLowStockInventories(threshold);

	console.log("Lo que trae para la gráfica", appointmentsCompleted);

	return (
		<div className="flex flex-col gap-4 p-4">
			{/*Header*/}

			<div className="flex items-end justify-between gap-3">Dashboard</div>
			{/*Content*/}
			<div className="rounded-none border border-border">
				<div className="grid grid-cols-4 gap-2">
					<Card>
						{isLoadingAppointments ? (
							<div className="p-4">
								<Skeleton className="h-4 w-full mb-2" />
								<Skeleton className="h-4 w-24 mb-4" />
								<Skeleton className="h-8 w-full" />
							</div>
						) : (
							<Fragment>
								<CardHeader>
									<CardAction>
										<Badge variant="secondary">
											<HiCalendarDays />
										</Badge>
									</CardAction>
									<CardTitle>Citas</CardTitle>
									<CardDescription>{totalAppointments || 0}</CardDescription>
								</CardHeader>
								<CardFooter>
									<Button
										onClick={() => router.push("/appointments")}
										className="w-full"
									>
										Ver
									</Button>
								</CardFooter>
							</Fragment>
						)}
					</Card>
					<Card>
						{isLoadingClients ? (
							<div className="p-4">
								<Skeleton className="h-4 w-full mb-2" />
								<Skeleton className="h-4 w-24 mb-4" />
								<Skeleton className="h-8 w-full" />
							</div>
						) : (
							<Fragment>
								<CardHeader>
									<CardAction>
										<Badge variant="secondary">
											<HiUserGroup />
										</Badge>
									</CardAction>
									<CardTitle>Clientes</CardTitle>
									<CardDescription>{totalClients || 0}</CardDescription>
								</CardHeader>
								<CardFooter>
									<Button
										onClick={() => router.push("/clients")}
										className="w-full"
									>
										Ver
									</Button>
								</CardFooter>
							</Fragment>
						)}
					</Card>
					<Card>
						{isLoadingInventory ? (
							<div className="p-4">
								<Skeleton className="h-4 w-full mb-2" />
								<Skeleton className="h-4 w-24 mb-4" />
								<Skeleton className="h-8 w-full" />
							</div>
						) : (
							<Fragment>
								<CardHeader>
									<CardAction>
										<Badge variant="secondary">
											<MdOutlineInventory />
										</Badge>
									</CardAction>
									<CardTitle>Inventario</CardTitle>
									<CardDescription>{totalInventory || 0}</CardDescription>
								</CardHeader>
								<CardFooter>
									<Button
										onClick={() => router.push("/inventory")}
										className="w-full"
									>
										Ver
									</Button>
								</CardFooter>
							</Fragment>
						)}
					</Card>
					<Card>
						{isLoadingLowInventory ? (
							<div className="p-4">
								<Skeleton className="h-4 w-full mb-2" />
								<Skeleton className="h-4 w-24 mb-4" />
								<Skeleton className="h-8 w-full" />
							</div>
						) : (
							<Fragment>
								<CardHeader>
									<CardAction>
										<Badge variant="secondary">
											<PiEmpty />
										</Badge>
									</CardAction>
									<CardTitle>Bajo stock</CardTitle>
									<CardDescription>
										{lowInventory > 1
											? "productos tienen menos de 5 en el stock"
											: lowInventory === 1
												? "Un producto esta en bajo en stock"
												: 0}
									</CardDescription>
								</CardHeader>
								<CardFooter>
									<Button
										onClick={() => router.push("/inventory")}
										className="w-full"
									>
										Ver
									</Button>
								</CardFooter>
							</Fragment>
						)}
					</Card>
				</div>
			</div>
			<Separator className="my-4" />
			{!isLoadingAppointmentsCompleted && (
				<AreaChartExample data={appointmentsCompleted} />
			)}
		</div>
	);
}
