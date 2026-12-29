import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import PageContainer from "./PageContainer";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  icon?: LucideIcon;
  visualIcons?: LucideIcon[];
  image?: string;
  imageAlt?: string;
  stats?: ReactNode;
  className?: string;
  descriptionClassName?: string;
};

export default function PageIntro({ eyebrow, title, description, icon: Icon, visualIcons, image, imageAlt = "", stats, className = "", descriptionClassName = "" }: PageIntroProps) {
  const icons = visualIcons ?? (Icon ? [Icon, Icon, Icon, Icon] : []);

  return (
    <section className={`page-intro relative overflow-hidden border-b border-white/10 pb-8 pt-28 sm:pb-10 sm:pt-32 ${className}`.trim()}>
      <PageContainer>
        <div className={image ? "grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]" : "grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]"}>
          <div className="relative z-10 max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-cyan-400">
              {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
              {eyebrow}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
            <p className={`page-intro-description mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 ${descriptionClassName}`.trim()}>{description}</p>
          </div>
          {image ? (
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[540px] overflow-hidden rounded-[2rem] border border-cyan-200/20 bg-[#0a1b25]">
              <div aria-hidden="true" className="absolute inset-4 rounded-[1.5rem] border border-cyan-300/20" />
              <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
            </div>
          ) : (
            <div aria-hidden="true" className="intro-visual relative hidden min-h-[220px] items-center justify-center lg:flex">
              <div className="absolute h-52 w-52 rounded-full border border-cyan-300/25 bg-cyan-400/5 shadow-[0_0_90px_rgba(34,211,238,.13)]" />
              <div className="relative flex items-center gap-3">
                {icons.slice(0, 4).map((VisualIcon, index) => (
                  <div key={index} className={`intro-visual-card flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-200/25 bg-[#0a1b25]/90 text-cyan-300 shadow-lg intro-visual-card-${index + 1}`}>
                    <VisualIcon className="h-8 w-8" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
              <span className="absolute right-0 top-1/2 hidden h-px w-12 bg-gradient-to-r from-cyan-300/50 to-transparent xl:block" />
            </div>
          )}
        </div>
        {stats && <div className="mt-8 border-t border-white/10 pt-4">{stats}</div>}
      </PageContainer>
    </section>
  );
}
