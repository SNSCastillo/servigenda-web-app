import { Cell, Pie, PieChart, Tooltip } from "recharts";
import { Text } from "../ui/text";

type PieData = {
	name: string;
	value: number;
	fill?: string;
};

interface PieChartProps {
	data: PieData[];
	isAnimationActive?: boolean;
}

export default function PieChartDefault({
	data,
	isAnimationActive = true,
}: PieChartProps) {
	return (
		<div className="bg-secondary rounded-md">
			<Text textVariant="accent.primary" className="p-4">
				Entrada y salida en el inventario
			</Text>
			<PieChart
				title="Entrada y salida en el inventario"
				width={400}
				height={400}
			>
				<Pie
					data={data}
					dataKey="value"
					nameKey="name"
					isAnimationActive={isAnimationActive}
				>
					{data.map((item) => (
						<Cell key={item.name} fill={item.fill} />
					))}
				</Pie>

				<Tooltip />
			</PieChart>
		</div>
	);
}
