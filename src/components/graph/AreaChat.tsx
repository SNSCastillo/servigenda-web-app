import {
	Area,
	AreaChart,
	CartesianGrid,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { Text } from "../ui/text";

interface AreaChartData {
	fecha: string;
	[key: string]: string | number;
}

interface AreaChartExampleProps {
	data: AreaChartData[];
	isAnimationActive?: boolean;
}

const colors = [
	"#8884d8",
	"#82ca9d",
	"#ffc658",
	"#ff8042",
	"#0088FE",
	"#00C49F",
];

const AreaChartExample = ({
	data,
	isAnimationActive = true,
}: AreaChartExampleProps) => {
	const services = Array.from(
		new Set(
			data.flatMap((item) =>
				Object.keys(item).filter((key) => key !== "fecha"),
			),
		),
	);

	const normalizedData = data.map((item) => {
		const newItem: AreaChartData = {
			fecha: item.fecha,
		};

		services.forEach((service) => {
			newItem[service] = item[service] ?? 0;
		});

		return newItem;
	});

	return (
		<div className="bg-secondary">
			<Text textVariant="accent.primary" className="p-4">
				Citas confirmadas en la semana actual
			</Text>
			<AreaChart
				style={{
					width: "100%",
					maxWidth: "700px",
					maxHeight: "70vh",
					aspectRatio: 1.618,
				}}
				responsive
				data={normalizedData}
				margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
				title="Citas confirmadas en la semana actual"
			>
				<CartesianGrid strokeDasharray="3 3" />

				<XAxis dataKey="fecha" />

				<YAxis width="auto" />

				<Tooltip />

				{services.map((service, index) => (
					<Area
						key={service}
						type="monotone"
						dataKey={service}
						stroke={colors[index % colors.length]}
						fillOpacity={1}
						fill={colors[index % colors.length]}
						isAnimationActive={isAnimationActive}
					/>
				))}
			</AreaChart>
		</div>
	);
};

export default AreaChartExample;
