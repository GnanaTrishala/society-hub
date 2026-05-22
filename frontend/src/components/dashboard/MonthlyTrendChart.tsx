import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useChartTheme } from "../../hooks/useChartTheme";
import type { MonthlyCount } from "../../types/dashboard";
import ChartEmptyState from "./ChartEmptyState";
import ChartTooltip from "./ChartTooltip";

interface MonthlyTrendChartProps {
  data: MonthlyCount[];
}

export default function MonthlyTrendChart({ data }: MonthlyTrendChartProps) {
  const chartTheme = useChartTheme();

  const chartData = data.map((item) => ({
    month: item.month,
    count: item.count,
  }));

  if (chartData.length === 0) {
    return <ChartEmptyState message="Not enough history yet" />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 8 }}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartTheme.secondary} stopOpacity={0.35} />
            <stop offset="100%" stopColor={chartTheme.secondary} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={chartTheme.gridStroke} vertical={false} />
        <XAxis
          dataKey="month"
          tick={{ fontSize: 11, fill: chartTheme.axisColor }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 11, fill: chartTheme.axisColor }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<ChartTooltip />} />
        <Area
          type="monotone"
          dataKey="count"
          stroke={chartTheme.secondary}
          strokeWidth={2.5}
          fill="url(#trendFill)"
          dot={{ r: 4, fill: chartTheme.secondary, strokeWidth: 0 }}
          activeDot={{ r: 6 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
