import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

type CardStatus = "stable" | "watch" | "critical";

type TrendDirection = "up" | "down" | "flat";

interface TrendBadgeProps {
  direction: TrendDirection;
  value: string;
  caption?: string;
}

export interface VitalCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  unit: string;
  subtitle: string;
  status: CardStatus;
  trend: {
    direction: TrendDirection;
    value: string;
    caption: string;
  };
  recordedAt: string;
}

function TrendBadge({ direction, value, caption }: TrendBadgeProps) {
  const icon =
    direction === "up" ? (
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    ) : direction === "down" ? (
      <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
    ) : (
      <Minus className="h-4 w-4" aria-hidden="true" />
    );

  const toneClass =
    direction === "down"
      ? "text-clinic-300"
      : direction === "up"
        ? "text-warning-300"
        : "text-slate-300";

  return (
    <div className={`flex items-center gap-2 text-xs font-medium ${toneClass}`}>
      {icon}
      <span>{value}</span>
      {caption ? <span className="text-slate-400">{caption}</span> : null}
    </div>
  );
}

function statusStyles(status: CardStatus) {
  switch (status) {
    case "critical":
      return {
        ring: "ring-danger-500/30",
        badge: "bg-danger-500/15 text-danger-200 ring-1 ring-danger-500/30",
        dot: "bg-danger-400"
      };
    case "watch":
      return {
        ring: "ring-warning-500/25",
        badge: "bg-warning-500/15 text-warning-100 ring-1 ring-warning-500/25",
        dot: "bg-warning-300"
      };
    default:
      return {
        ring: "ring-clinic-500/25",
        badge: "bg-clinic-500/15 text-clinic-100 ring-1 ring-clinic-500/25",
        dot: "bg-clinic-300"
      };
  }
}

export function VitalCard({
  icon: Icon,
  title,
  value,
  unit,
  subtitle,
  status,
  trend,
  recordedAt
}: VitalCardProps) {
  const styles = statusStyles(status);

  return (
    <article
      className={`glass-panel rounded-3xl p-5 transition duration-300 hover:-translate-y-0.5 hover:shadow-pulse ${styles.ring}`}
      aria-label={`${title} vital sign card`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/6 text-clinic-200 ring-1 ring-white/10">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${styles.badge}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
                {status.toUpperCase()}
              </span>
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-400">{subtitle}</p>
          </div>
        </div>

        <TrendBadge direction={trend.direction} value={trend.value} caption={trend.caption} />
      </div>

      <div className="mt-6 flex items-end gap-2">
        <span className="text-4xl font-semibold tracking-tight text-white">{value}</span>
        <span className="pb-1 text-sm font-medium text-slate-400">{unit}</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-slate-400">
        <span>Recorded {recordedAt}</span>
        <span>Secure telemetry</span>
      </div>
    </article>
  );
}
