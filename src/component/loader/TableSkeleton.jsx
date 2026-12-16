
import { Skeleton } from "antd";

export default function TableSkeleton({
  rows = 5,
  columns = 4,
}) {
  return (
    <div>
      {/* Table Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: 16,
          padding: "16px 12px",
          borderBottom: "1px solid #f0f0f0",
        }}
      >
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton.Input
            key={i}
            active
            size="small"
            block
          />
        ))}
      </div>

      {/* Table Rows */}
      {Array.from({ length: rows }).map((_, row) => (
        <div
          key={row}
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 16,
            padding: "18px 12px",
            borderBottom: "1px solid #f5f5f5",
          }}
        >
          {Array.from({ length: columns }).map((_, col) => (
            <Skeleton.Input
              key={col}
              active
              size="small"
              block
            />
          ))}
        </div>
      ))}
    </div>
  );
}
