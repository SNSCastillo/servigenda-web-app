import {
	Bar,
	BarChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { Text } from "../ui/text";

type EarningsData = {
	month: string;
	earnings: number;
};

interface EarningsChartProps {
	data: EarningsData[];
	isAnimationActive?: boolean;
}

export default function EarningsChart({
	data,
	isAnimationActive = true,
}: EarningsChartProps) {
	return (
		<div className="bg-secondary rounded-md">
			<Text textVariant="accent.primary" className="p-4">
				Ganancias durante el año
			</Text>
			<ResponsiveContainer
				title="Ganancias durante el año"
				width="100%"
				height={350}
			>
				<BarChart
					data={data}
					margin={{ top: 20, right: 20, left: 20, bottom: 5 }}
				>
					<CartesianGrid strokeDasharray="3 3" />

					<XAxis
						dataKey="month"
						tickFormatter={(value: string) => value.slice(0, 3)}
					/>

					<YAxis
						tickFormatter={(value) =>
							new Intl.NumberFormat("es-MX", {
								notation: "compact",
							}).format(value)
						}
					/>

					<Tooltip
						formatter={(value) => {
							if (typeof value !== "number") return value ?? "";

							return new Intl.NumberFormat("es-MX", {
								style: "currency",
								currency: "MXN",
							}).format(value);
						}}
					/>

					<Bar
						dataKey="earnings"
						fill="#2563eb"
						radius={[8, 8, 0, 0]}
						isAnimationActive={isAnimationActive}
					/>
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
}
