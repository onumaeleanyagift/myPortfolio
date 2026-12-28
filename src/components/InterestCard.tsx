import type { LucideIcon } from "lucide-react";

type InterestCardProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  className?: string;
};

export default function InterestCard({ icon: Icon, title, description, className = "" }: InterestCardProps) {
  return (
    <article className={`rounded-2xl border border-cyan-200/15 bg-[#0a1b25] p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-[0_16px_50px_rgba(0,0,0,.2)] ${className}`.trim()}>
      <Icon aria-hidden="true" className="h-8 w-8 text-slate-200" strokeWidth={1.7} />
      <h3 className="mt-4 font-semibold leading-snug text-white">{title}</h3>
      {description && <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>}
    </article>
  );
}
