import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down";
  sparkline?: number[];
}

const StatCard = ({
  label,
  value,
  change,
  trend,
  sparkline = []
}: StatCardProps) => {
  const maxValue = Math.max(...sparkline);
  const minValue = Math.min(...sparkline);
  const range = maxValue - minValue || 1;
  const isUp = trend === "up";

  return (
    <div className="pe-stat-card animate-fade-in">
      <div className="d-flex align-items-center gap-2 mb-2">
        <div
          className={`rounded-circle d-flex align-items-center justify-content-center`}
          style={{
            width: "24px",
            height: "24px",
            backgroundColor: isUp
              ? "rgba(45, 212, 191, 0.2)"
              : "rgba(239, 68, 68, 0.2)"
          }}
        >
          {isUp ? (
            <TrendingUp size={14} className="text-primary-pe" />
          ) : (
            <TrendingDown size={14} className="text-danger-pe" />
          )}
        </div>
        <span className="text-muted-pe small">{label}</span>
      </div>

      <div className="d-flex align-items-end justify-content-between">
        <div>
          <p className="h4 fw-bold mb-1 text-muted-pe">{value}</p>
          <span
            className="small fw-medium px-2 py-1 rounded-pill"
            style={{
              backgroundColor: isUp
                ? "rgba(45, 212, 191, 0.1)"
                : "rgba(239, 68, 68, 0.1)",
              color: isUp ? "var(--pe-primary)" : "var(--pe-danger)",
              fontSize: "0.75rem"
            }}
          >
            {isUp ? "+" : ""}
            {change}%
          </span>
        </div>

        {/* Mini sparkline */}
        <div className="pe-sparkline">
          {sparkline.map((val, i) => (
            <div
              key={i}
              className={`pe-sparkline-bar ${isUp ? "positive" : "negative"}`}
              style={{
                height: `${((val - minValue) / range) * 100}%`,
                minHeight: "4px"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
