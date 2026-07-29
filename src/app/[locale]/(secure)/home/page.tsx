"use client";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import { HiUserGroup } from "react-icons/hi";
import { HiCalendarDays } from "react-icons/hi2";
import { MdOutlineInventory } from "react-icons/md";
import { PiEmpty } from "react-icons/pi";
import AreaChartExample from "@/components/graph/AreaChat";
import EarningsChart from "@/components/graph/EarningsChart";
import PieChartDefault from "@/components/graph/PieChart";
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
	useEarningsForYear,
} from "@/lib/api/hooks/appointments.hook";
import { useClients } from "@/lib/api/hooks/clients.hook";
import {
	useAllInventory,
	useInventories,
	useLowStockInventories,
} from "@/lib/api/hooks/inventory.hook";
import { useAppointmentsStore } from "@/lib/stores/appointments.store";
import { useClientsStore } from "@/lib/stores/clientes.store";
import {
	useInventoryStore,
	useLowStockInventoryQuery,
} from "@/lib/stores/inventory.store";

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

	const { data: allInventory, isLoading: isLoaginglInventory } =
		useAllInventory();

	const { data: earningsForYear, isLoading: isLoadingEarningsForYear } =
		useEarningsForYear();

	const chartData = (allInventory ?? []).reduce(
		(acc, movement) => {
			if (movement.movementType === "ENTRY") {
				acc[0].value += movement.quantity;
			} else {
				acc[1].value += movement.quantity;
			}

			return acc;
		},
		[
			{
				name: "Entradas",
				value: 0,
				fill: "#22c55e",
			},
			{
				name: "Salidas",
				value: 0,
				fill: "#ef4444",
			},
		],
	);

	return (
		<div className="flex flex-col gap-4 p-4">
			{/*Header*/}

			{/* <div className="flex items-end justify-between gap-3">Dashboard</div> */}
			{/*Content*/}
			<div className="mb-4">
				<div className="grid grid-cols-4 gap-2">
					<Card className="rounded-md justify-between">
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
										<Badge variant="secondary" className="rounded-full">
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
					<Card className="rounded-md justify-between">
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
										<Badge variant="secondary" className="rounded-full">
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
					<Card className="rounded-md justify-between">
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
										<Badge variant="secondary" className="rounded-full">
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
					<Card className="rounded-md justify-between">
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
										<Badge variant="secondary" className="rounded-full">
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
			<div className="flex justify-between items-center">
				{!isLoadingAppointmentsCompleted &&
					appointmentsCompleted.length > 0 && (
						<AreaChartExample data={appointmentsCompleted} />
					)}
				{!isLoaginglInventory &&
					chartData.length > 0 &&
					chartData.filter((c) => c.value > 0).length > 0 && (
						<PieChartDefault data={chartData} />
					)}
			</div>
			{!isLoadingEarningsForYear &&
				earningsForYear.length > 0 &&
				earningsForYear.filter((e) => e.earnings > 0).length > 0 && (
					<EarningsChart data={earningsForYear} />
				)}
		</div>
	);
}
