"use client";

import { useMemo, useState } from "react";
import { Card, Segmented, Spin, Typography } from "antd";
import { PieChartOutlined, BarChartOutlined } from "@ant-design/icons";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";


const { Text } = Typography;

// Distinct, non-generic palette — avoids default chart-library rainbow
const COLORS = [
  "#a855f7", // purple (brand)
  "#34d399", // emerald
  "#fbbf24", // amber
  "#38bdf8", // sky
  "#f472b6", // pink
  "#818cf8", // indigo
  "#fb923c", // orange
  "#4ade80", // green
];

function formatPlays(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { genre, plays, percent } = payload[0].payload;
  return (
    <div
      style={{
        background: "#1a0a24",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 8,
        padding: "8px 12px",
      }}
    >
      <Text style={{ color: "#9ca3af", fontSize: 12, display: "block", marginBottom: 4 }}>
        {genre}
      </Text>
      <Text style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
        {plays.toLocaleString()} plays{" "}
        <span style={{ color: "#9ca3af", fontWeight: 400 }}>({percent}%)</span>
      </Text>
    </div>
  );
}

export default function GenreDistribution({ data, isLoading }) {
  const [view, setView] = useState("pie");
  const rawData = data ?? fakeGenreDistribution;

  const total = rawData.reduce((sum, d) => sum + d.plays, 0);
  const chartData = useMemo(
    () =>
      [...rawData]
        .sort((a, b) => b.plays - a.plays)
        .map((d) => ({ ...d, percent: ((d.plays / total) * 100).toFixed(1) })),
    [rawData, total]
  );

  const topGenre = chartData[0];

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
            Genre distribution
          </Text>
          {topGenre && (
            <Text style={{ color: "#9ca3af", fontSize: 13 }}>
              <span style={{ color: "#c4b5fd", fontWeight: 500 }}>{topGenre.genre}</span> leads
              with {topGenre.percent}% of plays
            </Text>
          )}
        </div>

        <Segmented
          value={view}
          onChange={setView}
          options={[
            { label: <PieChartOutlined />, value: "pie" },
            { label: <BarChartOutlined />, value: "bar" },
          ]}
        />
      </div>

      {isLoading ? (
        <div style={{ height: 288, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Spin tip="Loading genre data..." />
        </div>
      ) : view === "pie" ? (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
          {/* Pie */}
          <div style={{ flex: "1 1 260px", height: 256 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="plays"
                  nameKey="genre"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                  stroke="none"
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend list */}
          <div style={{ flex: "1 1 220px" }}>
            {chartData.map((d, i) => (
              <div
                key={d.genre}
                style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: COLORS[i % COLORS.length],
                    flexShrink: 0,
                  }}
                />
                <Text style={{ color: "#d1d5db", fontSize: 13, flex: 1 }}>{d.genre}</Text>
                <Text style={{ color: "#6b7280", fontSize: 13 }}>{d.percent}%</Text>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ height: 288 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
              <XAxis
                type="number"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={formatPlays}
              />
              <YAxis
                type="category"
                dataKey="genre"
                stroke="#9ca3af"
                fontSize={13}
                tickLine={false}
                axisLine={false}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#ffffff08" }} />
              <Bar dataKey="plays" radius={[0, 6, 6, 0]} barSize={20}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
