import { cn } from "@/lib/utils";

interface RiskBadgeProps {
  level: "HIGH" | "MEDIUM" | "LOW" | "MODERATE";
}

const RiskBadge = ({ level }: RiskBadgeProps) => {
  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
      level === "HIGH" && "bg-destructive/20 text-destructive",
      level === "MEDIUM" && "bg-amber-500/20 text-amber-400",
      level === "MODERATE" && "bg-amber-500/20 text-amber-400",
      level === "LOW" && "bg-primary/20 text-primary",
    )}>
      {level}
    </span>
  );
};

export default RiskBadge;
