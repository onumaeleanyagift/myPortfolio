import type { LucideIcon } from "lucide-react";

type StatItemProps = {
  icon: LucideIcon;
  value: string;
  label: string;
  detail?: string;
  variant?: "default" | "compact";
  className?: string;
};

export default function StatItem({
  icon: Icon,
  value,
  label,
  detail,
  variant = "default",
  className = "",
}: StatItemProps) {
  if (variant === "compact") {
    return (
      <div className={`flex min-w-0 items-center gap-3 ${className}`.trim()}>
        <Icon
          aria-hidden="true"
          className="h-6 w-6 shrink-0 text-cyan-400"
          strokeWidth={1.8}
        />
        <div className="min-w-0">
          <p className="text-xl font-bold leading-tight text-white">{value}</p>
          <p className="text-xs font-medium text-slate-300">{label}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex min-w-0 items-center gap-3 border-white/10 px-0 py-3 sm:px-4 first:pl-0 last:pr-0 sm:border-r sm:last:border-r-0 ${className}`.trim()}
    >
      <Icon
        aria-hidden="true"
        className="h-7 w-7 shrink-0 text-cyan-400"
        strokeWidth={1.8}
      />
      <div className="min-w-0">
        <p className="text-lg font-bold leading-tight text-white">{value}</p>
        <p className="text-xs font-medium text-slate-300">{label}</p>
        {detail && (
          <p className="mt-0.5 text-xs leading-snug text-slate-500">{detail}</p>
        )}
      </div>
    </div>
  );
}
