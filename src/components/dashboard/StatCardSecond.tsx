import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  trend: "up" | "down";
  sparkline?: number[];
}

const StatCardSecond = ({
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
      <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
        <span className="text-muted-pe small">{label}</span>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
        <h4 className="text-muted-pe">7J9K887TZ</h4>
      </div>

      <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
        <span className="text-muted-pe small">Flagged unusual events</span>
      </div>
    </div>
  );
};

export default StatCardSecond;
