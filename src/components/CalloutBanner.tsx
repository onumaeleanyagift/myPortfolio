import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import ActionButton from "./ActionButton";

type CalloutBannerProps = {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  action: string;
};

export default function CalloutBanner({ icon, title, description, href, action }: CalloutBannerProps) {
  return (
    <section className="rounded-2xl border border-cyan-300/35 bg-gradient-to-r from-[#102630] via-[#0a1b25] to-[#06212a] p-5 shadow-[0_12px_40px_rgba(0,0,0,.16)] sm:p-7 lg:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex shrink-0 items-center justify-center border-b border-cyan-300/50 pb-4 text-cyan-300 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">{icon}</div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">{description}</p>
        </div>
        <ActionButton href={href} className="shrink-0 px-5 py-3 text-sm">
          {action}<ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </ActionButton>
      </div>
    </section>
  );
}
