import { ArrowUpRight, BrainCircuit, Cloud, Layers3, Network, Send, ShieldCheck, Settings2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import TechnologyTag from "../components/TechnologyTag";
import ActionButton from "../components/ActionButton";
import PageContainer from "../components/PageContainer";
import HomeProjectHighlights from "../sections/HomeProjectHighlights";
import HeroSection from "../sections/HeroSection";
import TechStackTicker from "../sections/TechStackTicker";
import usePortfolioData, { getProjectIcon } from "../hooks/usePortfolioData";

const interests: { icon: LucideIcon; title: string }[] = [
  { icon: Cloud, title: "Cloud Computing" },
  { icon: Network, title: "Distributed Systems" },
  { icon: ShieldCheck, title: "Cybersecurity" },
  { icon: Layers3, title: "Platform Engineering" },
  { icon: BrainCircuit, title: "AI Security & Trustworthy AI" },
  { icon: Settings2, title: "Infrastructure Automation" },
];

export default function HomePage() {
  const { projects, yearsExperience } = usePortfolioData();
  const projectCards = projects.slice(0, 4);

  return (
    <>
      <HeroSection projectsBuilt={projects.length} yearsExperience={yearsExperience} />
      <TechStackTicker />
      <HomeProjectHighlights projects={projects} />

      <section className="home-interests-section bg-[#020c12] py-7 sm:py-8">
        <PageContainer>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 sm:w-[40%]"><span aria-hidden="true" className="text-xl font-black italic tracking-[-0.22em] text-cyan-400">//</span><h2 className="text-2xl font-bold text-white">Research Interests</h2></div>
            <p className="border-l border-white/20 pl-4 text-sm text-slate-300">Areas I’m exploring for my Master’s and future PhD in Software Engineering.</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {interests.map(({ icon: Icon, title }) => <article key={title} className="home-interest-card flex min-h-[96px] flex-col items-center justify-center rounded-2xl border border-cyan-200/20 px-2 py-3 text-center text-slate-200"><Icon aria-hidden="true" className="h-8 w-8" strokeWidth={1.7} /><h3 className="mt-2 text-xs leading-4 text-white sm:text-sm">{title}</h3></article>)}
          </div>
        </PageContainer>
      </section>

      <section className="home-projects-section bg-[#020c12] pb-8 pt-3 sm:pb-10">
        <PageContainer>
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white"><span aria-hidden="true" className="text-lg font-black italic tracking-[-0.22em] text-cyan-400">//</span> More Projects</h2>
            <a className="inline-flex items-center gap-2 text-xs font-medium text-slate-200 hover:text-cyan-300 sm:text-sm" href="/projects">View All Projects <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {projectCards.map((project) => { const Icon = getProjectIcon(project); return <article key={project.id} className="home-project-card rounded-2xl border border-cyan-200/20 p-4">
              <Icon aria-hidden="true" className="h-8 w-8 text-cyan-300" strokeWidth={1.8} />
              <h3 className="mt-2 min-h-10 text-base font-semibold leading-5 text-white">{project.title}</h3>
              <p className="home-project-description mt-1 min-h-10 text-xs leading-4 text-slate-300">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">{(project.technologies ?? []).slice(0, 2).map((tag) => <TechnologyTag key={tag} name={tag} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-slate-200" iconClassName="h-3 w-3" />)}</div>
            </article>; })}
            {projects.length === 0 && <p className="text-slate-300 sm:col-span-2 lg:col-span-4">Add projects in the admin page to show them here.</p>}
          </div>
        </PageContainer>
      </section>

      <section className="home-cta-section bg-[#020c12] pb-8 pt-2 sm:pb-9">
        <PageContainer>
          <div className="home-cta flex flex-col gap-4 rounded-2xl border border-cyan-300/45 bg-gradient-to-r from-[#172531] via-[#0c1c27] to-[#06212b] p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
            <div className="flex shrink-0 items-center justify-center border-b border-cyan-300/45 pb-3 text-slate-300 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5"><Send aria-hidden="true" className="h-10 w-10 -rotate-12" strokeWidth={1.5} /></div>
            <div className="flex-1"><h2 className="text-2xl font-bold text-white">Let’s build something together.</h2><p className="mt-2 text-sm leading-5 text-slate-200">I’m open to job opportunities, research collaborations, and impactful projects.</p></div>
            <ActionButton href="/contact" className="shrink-0 px-5 py-3 text-sm">Get in Touch <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></ActionButton>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
