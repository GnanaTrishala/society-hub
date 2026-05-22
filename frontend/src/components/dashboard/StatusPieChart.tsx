import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { useChartTheme } from "../../hooks/useChartTheme";
import { STATUSES } from "../../lib/maintenance";
import type { StatusCount } from "../../types/dashboard";
import ChartEmptyState from "./ChartEmptyState";
import ChartTooltip from "./ChartTooltip";

interface StatusPieChartProps {
  data: StatusCount[];
}

export default function StatusPieChart({ data }: StatusPieChartProps) {
  const chartTheme = useChartTheme();

  const chartData = data.map((item) => ({
    name: STATUSES.find((s) => s.value === item.status)?.label ?? item.status,
    value: item.count,
  }));

  if (chartData.length === 0) {
    return <ChartEmptyState />;
  }

  const total = chartData.reduce((sum, d) => sum + d.value, 0);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="45%"
          innerRadius="52%"
          outerRadius="78%"
          paddingAngle={3}
          stroke="none"
        >
          {chartData.map((_, index) => (
            <Cell key={index} fill={chartTheme.colors[index % chartTheme.colors.length]} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          formatter={(value) => (
            <span style={{ fontSize: 12, color: chartTheme.axisColor }}>{value}</span>
          )}
        />
        <text
          x="50%"
          y="45%"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontSize: 22, fontWeight: 700, fill: chartTheme.axisColor }}
        >
          {total}
        </text>
      </PieChart>
    </ResponsiveContainer>
  );
}
