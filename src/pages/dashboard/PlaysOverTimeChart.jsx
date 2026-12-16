"use client";

import { useMemo, useState } from "react";
import { Card, Segmented, Spin, Typography } from "antd";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const { Text } = Typography;

const RANGE_LABELS = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

// --- Mock data (swap out via the `data` prop once you have a real API) ---
function generateMockData() {
  const daily = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return {
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      plays: Math.round(8000 + Math.random() * 6000 + i * 150),
    };
  });

  const weekly = Array.from({ length: 12 }, (_, i) => ({
    label: `Week ${i + 1}`,
    plays: Math.round(45000 + Math.random() * 20000 + i * 800),
  }));

  const monthly = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ].map((m, i) => ({
    label: m,
    plays: Math.round(180000 + Math.random() * 80000 + i * 4000),
  }));

  return { daily, weekly, monthly };
}

function formatPlays(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#1a0a24",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
      }}
    >
      <Text style={{ color: "#9ca3af", fontSize: 12, display: "block" }}>{label}</Text>
      <Text style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
        {payload[0].value.toLocaleString()} plays
      </Text>
    </div>
  );
}

export default function PlaysOverTimeChart({ data, isLoading }) {
  const [range, setRange] = useState("daily");
  const dataset = useMemo(() => data ?? generateMockData(), [data]);
  const chartData = dataset[range];

  const totalPlays = chartData.reduce((sum, d) => sum + d.plays, 0);
  const avgPlays = Math.round(totalPlays / chartData.length);
  const periodNoun = range === "daily" ? "day" : range === "weekly" ? "week" : "month";

  return (
    <Card
      style={{
        background: "#150a1c",
        borderColor: "rgba(255,255,255,0.1)",
        borderRadius: 16,
      }}
      styles={{ body: { padding: 24 } }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: 600, display: "block" }}>
            Plays over time
          </Text>
          <Text style={{ color: "#9ca3af", fontSize: 13 }}>
            {totalPlays.toLocaleString()} total &middot; {avgPlays.toLocaleString()} avg per{" "}
            {periodNoun}
          </Text>
        </div>

        <Segmented
          value={range}
          onChange={setRange}
          options={Object.entries(RANGE_LABELS).map(([value, label]) => ({ label, value }))}
        />
      </div>

      {/* Chart */}
      {isLoading ? (
        <div style={{ height: 288, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Spin tip="Loading plays data..." />
        </div>
      ) : (
        <div style={{ height: 288 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="playsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis
                dataKey="label"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                interval={range === "daily" ? 1 : 0}
              />
              <YAxis
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatPlays}
                width={44}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="plays"
                stroke="#a855f7"
                strokeWidth={2.5}
                fill="url(#playsGradient)"
                dot={false}
                activeDot={{ r: 5, fill: "#a855f7", stroke: "#fff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
