import { Cell, Pie, PieChart, Tooltip } from "recharts";

type PieData = {
	name: string;
	value: number;
	fill?: string;
};

export default function PieChartDefault({
	data,
	isAnimationActive = true,
}: {
	data: PieData[];
	isAnimationActive?: boolean;
}) {
	return (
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
	);
}
