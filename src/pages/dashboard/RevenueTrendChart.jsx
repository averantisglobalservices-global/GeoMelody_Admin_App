"use client";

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
  monthly: "Monthly",
  quarterly: "Quarterly",
  yearly: "Yearly",
};

function formatCurrency(value, currency) {
  if (value >= 1_000_000) return `${currency}${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${currency}${(value / 1_000).toFixed(1)}K`;
  return `${currency}${value}`;
}

function CustomTooltip({ active, payload, label, currency }) {
  if (!active || !payload?.length) return null;
  const subs = payload.find((p) => p.dataKey === "subscriptions")?.value ?? 0;
  const ads = payload.find((p) => p.dataKey === "ads")?.value ?? 0;
  const total = payload.find((p) => p.dataKey === "total")?.value ?? subs + ads;

  return (
    <div
      style={{
        background: "#1a0a24",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
        minWidth: 170,
      }}
    >
      <Text style={{ color: "#9ca3af", fontSize: 12, display: "block", marginBottom: 4 }}>
        {label}
      </Text>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 13 }}>
        <Text style={{ color: "#9ca3af" }}>Subscriptions</Text>
        <Text style={{ color: "#fff", fontWeight: 500 }}>{formatCurrency(subs, currency)}</Text>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 13 }}>
        <Text style={{ color: "#9ca3af" }}>Ads</Text>
        <Text style={{ color: "#fff", fontWeight: 500 }}>{formatCurrency(ads, currency)}</Text>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          fontSize: 13,
          marginTop: 4,
          paddingTop: 4,
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Text style={{ color: "#d1d5db" }}>Total</Text>
        <Text style={{ color: "#34d399", fontWeight: 600 }}>{formatCurrency(total, currency)}</Text>
      </div>
    </div>
  );
}

export default function RevenueTrendChart({ data, isLoading, currency = "$" }) {
  const [range, setRange] = useState("monthly");
  const dataset = data ?? fakeRevenueTrend;
  const chartData = dataset[range];

  const totalRevenue = chartData.reduce((sum, d) => sum + d.total, 0);
  const latestTotal = chartData[chartData.length - 1]?.total ?? 0;
  const previousTotal = chartData[chartData.length - 2]?.total ?? latestTotal;
  const periodChange =
    previousTotal > 0 ? (((latestTotal - previousTotal) / previousTotal) * 100).toFixed(1) : "0.0";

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
            Revenue trend
          </Text>
          <Text style={{ color: "#9ca3af", fontSize: 13 }}>
            {formatCurrency(totalRevenue, currency)} total &middot; latest period{" "}
            <span style={{ color: Number(periodChange) >= 0 ? "#34d399" : "#f87171" }}>
              {Number(periodChange) >= 0 ? "+" : ""}
              {periodChange}%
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
              background: "rgba(168,85,247,0.75)",
              display: "inline-block",
            }}
          />
          Subscriptions
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#9ca3af" }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 2,
              background: "rgba(56,189,248,0.75)",
              display: "inline-block",
            }}
          />
          Ads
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
          Total
        </span>
      </div>

      {/* Chart */}
      {isLoading ? (
        <div style={{ height: 288, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Spin tip="Loading revenue data..." />
        </div>
      ) : (
        <div style={{ height: 288 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="label" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => formatCurrency(v, currency)}
                width={56}
              />
              <Tooltip
                content={<CustomTooltip currency={currency} />}
                cursor={{ fill: "#ffffff08" }}
              />
              <Bar
                dataKey="subscriptions"
                stackId="revenue"
                fill="#a855f7"
                fillOpacity={0.75}
                barSize={range === "yearly" ? 40 : 28}
              />
              <Bar
                dataKey="ads"
                stackId="revenue"
                fill="#38bdf8"
                fillOpacity={0.75}
                radius={[4, 4, 0, 0]}
                barSize={range === "yearly" ? 40 : 28}
              />
              <Line
                type="monotone"
                dataKey="total"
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
