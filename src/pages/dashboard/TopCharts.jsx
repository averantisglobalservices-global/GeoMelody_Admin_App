"use client";

import { useState } from "react";
import { Card, Segmented, Spin, Typography, Avatar } from "antd";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  MinusOutlined,
  StarOutlined,
  CustomerServiceOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

const RANGE_LABELS = {
  week: "This week",
  month: "This month",
  all: "All-time",
};

function formatPlays(value) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toString();
}

function TrendBadge({ trend, delta }) {
  if (trend === "new") {
    return (
      <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#c4b5fd", fontSize: 12, fontWeight: 500 }}>
        <StarOutlined style={{ fontSize: 11 }} /> New
      </span>
    );
  }
  if (trend === "up") {
    return (
      <span style={{ display: "flex", alignItems: "center", gap: 2, color: "#34d399", fontSize: 12, fontWeight: 500 }}>
        <ArrowUpOutlined style={{ fontSize: 10 }} /> {delta}
      </span>
    );
  }
  if (trend === "down") {
    return (
      <span style={{ display: "flex", alignItems: "center", gap: 2, color: "#f87171", fontSize: 12, fontWeight: 500 }}>
        <ArrowDownOutlined style={{ fontSize: 10 }} /> {delta}
      </span>
    );
  }
  return (
    <span style={{ display: "flex", alignItems: "center", color: "#6b7280", fontSize: 12, fontWeight: 500 }}>
      <MinusOutlined style={{ fontSize: 10 }} />
    </span>
  );
}

export default function TopCharts({ data, isLoading, limit = 8 }) {
  const [tab, setTab] = useState("tracks");
  const [range, setRange] = useState("week");
  const dataset = data ?? fakeTopCharts;
  const items = (dataset[tab]?.[range] ?? []).slice(0, limit);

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
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
          marginBottom: 20,
        }}
      >
        <Segmented
          value={tab}
          onChange={setTab}
          options={[
            {
              label: (
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <CustomerServiceOutlined /> Top tracks
                </span>
              ),
              value: "tracks",
            },
            {
              label: (
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <UserOutlined /> Top artists
                </span>
              ),
              value: "artists",
            },
          ]}
        />

        <Segmented
          value={range}
          onChange={setRange}
          options={Object.entries(RANGE_LABELS).map(([value, label]) => ({ label, value }))}
        />
      </div>

      {/* List */}
      {isLoading ? (
        <div style={{ height: 288, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Spin tip="Loading chart..." />
        </div>
      ) : (
        <div>
          {items.map((item, index) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "12px 0",
                borderBottom:
                  index < items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
              }}
            >
              {/* Rank */}
              <Text
                style={{
                  width: 24,
                  textAlign: "center",
                  fontSize: 14,
                  fontWeight: 600,
                  color: index < 3 ? "#c4b5fd" : "#6b7280",
                }}
              >
                {index + 1}
              </Text>

              {/* Avatar */}
              <Avatar
                shape={tab === "artists" ? "circle" : "square"}
                size={44}
                icon={tab === "artists" ? <UserOutlined /> : <CustomerServiceOutlined />}
                style={{ background: "rgba(255,255,255,0.08)", color: "#6b7280", flexShrink: 0 }}
              />

              {/* Name + subtitle */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 500,
                    display: "block",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.name}
                </Text>
                <Text
                  style={{
                    color: "#6b7280",
                    fontSize: 12,
                    display: "block",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.subtitle}
                </Text>
              </div>

              {/* Plays */}
              <div style={{ textAlign: "right" }}>
                <Text style={{ color: "#fff", fontSize: 14, fontWeight: 500, display: "block" }}>
                  {formatPlays(item.plays)}
                </Text>
                <Text style={{ color: "#6b7280", fontSize: 12 }}>plays</Text>
              </div>

              {/* Trend */}
              <div style={{ width: 48, display: "flex", justifyContent: "flex-end" }}>
                <TrendBadge trend={item.trend} delta={item.trendDelta} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
