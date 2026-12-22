import type { LucideIcon } from "lucide-react";

type StatItemProps = {
  icon: LucideIcon;
  value: string;
  label: string;
  detail?: string;
};

export default function StatItem({ icon: Icon, value, label, detail }: StatItemProps) {
  return (
    <div className="flex min-w-0 items-center gap-3 border-white/10 px-4 py-3 first:pl-0 last:pr-0 sm:border-r sm:last:border-r-0">
      <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-cyan-400" strokeWidth={1.8} />
      <div className="min-w-0">
        <p className="text-lg font-bold leading-tight text-white">{value}</p>
        <p className="text-xs font-medium text-slate-300">{label}</p>
        {detail && <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{detail}</p>}
      </div>
    </div>
  );
}
