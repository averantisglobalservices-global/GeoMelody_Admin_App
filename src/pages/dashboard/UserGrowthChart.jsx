
import { useState } from "react";
import { Card, Segmented, Spin, Typography } from "antd";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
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

function formatCount(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const signups = payload.find((p) => p.dataKey === "signups")?.value ?? 0;
  const cumulative = payload.find((p) => p.dataKey === "cumulative")?.value ?? 0;

  return (
    <div
      style={{
        background: "#1a0a24",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
        minWidth: 150,
      }}
    >
      <Text style={{ color: "#9ca3af", fontSize: 12, display: "block", marginBottom: 4 }}>
        {label}
      </Text>
      <Text style={{ color: "#fff", fontSize: 14, fontWeight: 600, display: "block" }}>
        +{signups.toLocaleString()}{" "}
        <span style={{ color: "#9ca3af", fontWeight: 400 }}>new signups</span>
      </Text>
      <Text style={{ color: "#c4b5fd", fontSize: 14, fontWeight: 600, display: "block" }}>
        {cumulative.toLocaleString()}{" "}
        <span style={{ color: "#9ca3af", fontWeight: 400 }}>total users</span>
      </Text>
    </div>
  );
}

export default function UserGrowthChart({ data, isLoading }) {
  const [range, setRange] = useState("daily");
  const dataset = data ?? fakeUserGrowth;
  const chartData = dataset[range];

  const totalNewSignups = chartData.reduce((sum, d) => sum + d.signups, 0);
  const latestTotal = chartData[chartData.length - 1]?.cumulative ?? 0;
  const growthRate =
    chartData.length > 1
      ? (
          ((chartData[chartData.length - 1].cumulative - chartData[0].cumulative) /
            chartData[0].cumulative) *
          100
        ).toFixed(1)
      : "0.0";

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
          marginBottom: 16,
        }}
      >
        <div>
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: 600, display: "block" }}>
            User growth
          </Text>
          <Text style={{ color: "#9ca3af", fontSize: 13 }}>
            {latestTotal.toLocaleString()} total users &middot; +{totalNewSignups.toLocaleString()}{" "}
            in this period{" "}
            <span style={{ color: Number(growthRate) >= 0 ? "#34d399" : "#f87171" }}>
              ({Number(growthRate) >= 0 ? "+" : ""}
              {growthRate}%)
            </span>
          </Text>
        </div>

        <Segmented
          value={range}
          onChange={setRange}
          options={Object.entries(RANGE_LABELS).map(([value, label]) => ({ label, value }))}
        />
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#9ca3af" }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              background: "rgba(168,85,247,0.6)",
              display: "inline-block",
            }}
          />
          New signups
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#9ca3af" }}>
          <span
            style={{
              width: 10,
              height: 2,
              borderRadius: 2,
              background: "#34d399",
              display: "inline-block",
            }}
          />
          Cumulative total
        </span>
      </div>

      {/* Chart */}
      {isLoading ? (
        <div style={{ height: 288, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Spin tip="Loading growth data..." />
        </div>
      ) : (
        <div style={{ height: 288 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                yAxisId="left"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCount}
                width={44}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatCount}
                width={44}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff08" }} />
              <Bar
                yAxisId="left"
                dataKey="signups"
                fill="#a855f7"
                fillOpacity={0.5}
                radius={[4, 4, 0, 0]}
                barSize={range === "monthly" ? 24 : 14}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="cumulative"
                stroke="#34d399"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: "#34d399", stroke: "#fff", strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
