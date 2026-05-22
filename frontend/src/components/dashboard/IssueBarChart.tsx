import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useChartTheme } from "../../hooks/useChartTheme";
import { ISSUE_TYPES } from "../../lib/maintenance";
import type { IssueCount } from "../../types/dashboard";
import ChartEmptyState from "./ChartEmptyState";
import ChartTooltip from "./ChartTooltip";

interface IssueBarChartProps {
  data: IssueCount[];
}

export default function IssueBarChart({ data }: IssueBarChartProps) {
  const chartTheme = useChartTheme();

  const chartData = data.map((item) => ({
    name: ISSUE_TYPES.find((i) => i.value === item.issue_type)?.label ?? item.issue_type,
    count: item.count,
  }));

  if (chartData.length === 0) {
    return <ChartEmptyState />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 48 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: chartTheme.axisColor }}
          angle={-28}
          textAnchor="end"
          interval={0}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 11, fill: chartTheme.axisColor }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: chartTheme.gridStroke }} />
        <Bar
          dataKey="count"
          fill={chartTheme.primary}
          radius={[6, 6, 0, 0]}
          maxBarSize={48}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
