import { ArrowUp, ArrowDown } from "lucide-react";

interface TradeCardProps {
  label: string;
  percentage: number;
  value: string;
  change: number;
  label1: string;
  percentage1: number;
  value1: string;
  change1: number;
}

const TradeCardBig = ({
  label,
  percentage,
  value,
  change,
  label1,
  percentage1,
  value1,
  change1
}: TradeCardProps) => {
  const isPositive = change >= 0;
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const isPositive1 = change1 >= 0;
  const circumference1 = 2 * Math.PI * 36;
  const strokeDashoffset1 =
    circumference1 - (percentage / 100) * circumference1;

  return (
    <>
      <div className="pe-card-gray animate-fade-in">
        <div>
          <p className="text-muted-pe small mb-3">{label}</p>

          <div className="d-flex align-items-center gap-3">
            {/* Circular progress */}
            <div className="pe-circular-progress">
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="var(--pe-card-light)"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="var(--pe-primary)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: "stroke-dashoffset 1s ease-out" }}
                />
              </svg>
              <div className="pe-circular-progress-value">{percentage}%</div>
            </div>

            <div className="flex-grow-1">
              <p className="h5 fw-bold mb-1">{value}</p>
              <div className="d-flex align-items-center gap-1">
                <span
                  className={isPositive ? "text-primary-pe" : "text-danger-pe"}
                  style={{ fontSize: "0.75rem" }}
                >
                  {isPositive ? "+" : ""}
                  {change}%
                </span>
              </div>
            </div>

            <div
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: isPositive
                  ? "rgba(45, 212, 191, 0.1)"
                  : "rgba(239, 68, 68, 0.1)"
              }}
            >
              {isPositive ? (
                <ArrowUp className="text-primary-pe" size={20} />
              ) : (
                <ArrowDown className="text-danger-pe" size={20} />
              )}
            </div>
          </div>
        </div>
        <div className="animate-fade-in mt-4">
          <p className="text-muted-pe small mb-3">{label1}</p>

          <div className="d-flex align-items-center gap-3">
            {/* Circular progress */}
            <div className="pe-circular-progress">
              <svg width="80" height="80" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="var(--pe-card-light)"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  fill="none"
                  stroke="var(--pe-primary)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference1}
                  strokeDashoffset={strokeDashoffset1}
                  style={{ transition: "stroke-dashoffset 1s ease-out" }}
                />
              </svg>
              <div className="pe-circular-progress-value">{percentage1}%</div>
            </div>

            <div className="flex-grow-1">
              <p className="h5 fw-bold mb-1">{value1}</p>
              <div className="d-flex align-items-center gap-1">
                <span
                  className={isPositive1 ? "text-primary-pe" : "text-danger-pe"}
                  style={{ fontSize: "0.75rem" }}
                >
                  {isPositive ? "+" : ""}
                  {change1}%
                </span>
              </div>
            </div>

            <div
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: isPositive1
                  ? "rgba(45, 212, 191, 0.1)"
                  : "rgba(239, 68, 68, 0.1)"
              }}
            >
              {isPositive1 ? (
                <ArrowUp className="text-primary-pe" size={20} />
              ) : (
                <ArrowDown className="text-danger-pe" size={20} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TradeCardBig;
