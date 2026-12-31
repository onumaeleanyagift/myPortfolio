import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  Crosshair,
  GraduationCap,
  Layers3,
} from "lucide-react";
import portrait from "../assets/images/Onuma-Hoodie-Cutout.png";
import ActionButton from "../components/ActionButton";
import PageContainer from "../components/PageContainer";
import StatItem from "../components/StatItem";

export default function HeroSection({
  projectsBuilt,
  yearsExperience,
}: {
  projectsBuilt: number;
  yearsExperience: number;
}) {
  const stats = [
    { icon: Code2, value: `${yearsExperience}+`, label: "Years of experience" },
    { icon: Layers3, value: `${projectsBuilt}`, label: "Projects built" },
    { icon: GraduationCap, value: "1", label: "Master’s (ongoing)" },
    {
      icon: Crosshair,
      value: "Focus",
      label: "Software Engineering, Cloud, Distributed Systems",
    },
  ];

  return (
    <section
      id="home"
      className="home-hero relative isolate overflow-hidden border-b border-white/10 bg-[#020c12] pt-16"
    >
      <div aria-hidden="true" className="hero-ambient absolute inset-0 -z-10" />
      <PageContainer>
        <div className="grid min-h-[420px] grid-cols-1 items-center gap-1 md:grid-cols-[1.1fr_0.9fr] lg:grid-cols-[0.96fr_1.04fr]">
          <div className="relative z-20 max-w-[560px] py-7 lg:py-9">
            <p className="hero-role-badge mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/45 px-3 py-1.5 text-xs font-medium text-white sm:text-sm">
              <Code2 aria-hidden="true" className="h-4 w-4" />
              Software Engineer <span className="text-cyan-300">
                •
              </span> Builder <span className="text-cyan-300">•</span>{" "}
              Researcher
            </p>
            <h1 className="max-w-[520px] text-[2.9rem] font-bold leading-[1.03] tracking-tight text-white sm:text-[3.5rem] md:text-5xl lg:text-[3.65rem]">
              Eleanya Onuma<span className="text-cyan-400">.</span>
            </h1>
            <p className="mt-3 text-lg font-semibold text-white sm:text-xl">
              Fullstack Software Engineer
            </p>
            <p className="mt-4 max-w-[520px] text-sm leading-[1.55] text-slate-200 sm:text-base">
              I build full-stack web applications, automate workflows, and work
              with data-driven systems that solve real problems.
            </p>
            <p className="mt-3 max-w-[520px] text-sm leading-[1.55] text-slate-200 sm:text-base">
              I’m deepening my focus in software engineering, cloud computing,
              distributed systems, and cybersecurity through my Master’s
              studies.
            </p>
            <div className="hero-actions mt-5 flex flex-nowrap gap-2">
              <ActionButton href="/projects" className="hero-action">
                <span>Explore My Work</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
              </ActionButton>
              <ActionButton
                href="Eleanya Gift Onuma_Software Engineer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="hero-action"
              >
                <span>View Full Résumé</span>
              </ActionButton>
            </div>
          </div>

          <div className="hero-art relative -mb-px mt-1 block h-[300px] w-full self-end sm:h-[330px] md:mt-0 md:h-[360px] lg:h-[420px]">
            <div
              aria-hidden="true"
              className="hero-glow-shape absolute bottom-4 left-1/2 h-[250px] w-[270px] -translate-x-1/2 md:bottom-5 md:left-auto md:right-[9%] md:h-[300px] md:w-[320px] lg:bottom-8 lg:h-[350px] lg:w-[390px]"
            />
            <img
              src={portrait}
              alt="Onuma wearing a black hoodie with an EO monogram"
              className="hero-cutout absolute bottom-0 left-[40%] z-10 h-[300px] w-[300px] -translate-x-1/2 object-contain object-bottom sm:left-[44%] md:left-auto md:right-[20%] md:h-[360px] md:w-[360px] md:translate-x-0 lg:right-[16%] lg:h-[420px] lg:w-[430px]"
            />

            <div className="hero-code-panel absolute right-0 top-[5%] z-[5] w-[168px] rounded-xl border border-slate-400/70 bg-[#07131c]/95 p-2.5 shadow-[0_12px_40px_rgba(0,0,0,.4)] sm:w-[185px] md:top-[8%] lg:top-[12%] lg:w-[205px] lg:p-3">
              <div className="mb-3 flex gap-1.5">
                <i className="h-2 w-2 rounded-full bg-rose-300" />
                <i className="h-2 w-2 rounded-full bg-amber-200" />
                <i className="h-2 w-2 rounded-full bg-cyan-300" />
              </div>
              <pre className="whitespace-pre-wrap font-mono text-xs leading-[1.45] text-slate-100">
                <span>const builder = &#123;</span>
                {"\n"} focus: [
                <span className="text-lime-300">{'"web applications"'}</span>,
                {"\n"} <span className="text-lime-300">{'"automation"'}</span>,
                {"\n"} <span className="text-lime-300">{'"data systems"'}</span>
                ,{"\n"}{" "}
                <span className="text-lime-300">{'"cloud & security"'}</span>],
                {"\n"}&#125;;
              </pre>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 border-t border-white/10 py-3 sm:grid-cols-4 sm:py-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
