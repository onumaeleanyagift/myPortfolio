import { useMemo, useState } from "react";
import { ChartNoAxesColumnIncreasing, Code2, Database, Layers3, Workflow } from "lucide-react";
import churchImage from "../assets/images/churchwebapp.png";
import jobImage from "../assets/images/Jobfinder.png";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import ProjectCard, { type PortfolioProject } from "../components/ProjectCard";
import CalloutBanner from "../components/CalloutBanner";

const projects: PortfolioProject[] = [
  {
    title: "Dominion City Alapere",
    description: "A full-stack church platform for sermons, daily devotionals, events, and text-to-speech, connected to Supabase for content storage.",
    technologies: ["React", "TypeScript", "Python", "Supabase"],
    category: "Fullstack",
    github: "https://github.com/dominioncityalapere/dcalapere_webapp",
    live: "https://dcalapere-webapp-kfjb.vercel.app",
    image: churchImage,
  },
  {
    title: "Health Content Companion",
    description: "A health information platform with articles, language support, and an AI assistant grounded in relevant health content.",
    technologies: ["React", "FastAPI", "Python", "Supabase"],
    category: "Health Tech",
    github: "https://github.com/onumaeleanyagift/health-companion",
    live: "https://frontend-seven-alpha-17.vercel.app",
  },
  {
    title: "North Light",
    description: "A portfolio website for a project management company, focused on clear brand presentation, accessibility, performance, and SEO.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Web Apps",
    status: "In development",
  } as PortfolioProject & { status: string },
  {
    title: "Job Finder App",
    description: "A job search application that uses the Adzuna API to display job listings with search and filters.",
    technologies: ["React", "JavaScript", "Adzuna API"],
    category: "Web Apps",
    github: "https://github.com/onumaeleanyagift/alx-capstone-project",
    live: "https://job-finder-opal.vercel.app/",
    image: jobImage,
  },
  {
    title: "Stock Analysis Dashboard",
    description: "A personal dashboard for exploring and presenting market data, with a focus on API data and clear visualization.",
    technologies: ["React", "TypeScript", "Python"],
    category: "Data & Analytics",
    github: "https://github.com/onumaeleanyagift/personal-website-simvo",
    live: "https://onumaeleanyagift.github.io/personal-website-simvo/personal-website/dist/",
  },
  {
    title: "Text Analysis Tool",
    description: "A Python utility that reads text files and calculates word frequency and other useful text statistics.",
    technologies: ["Python"],
    category: "Other",
    github: "https://github.com/onumaeleanyagift/text-analysis-tool",
  },
];

const filters = ["All Projects", "Web Apps", "Fullstack", "Data & Analytics", "Health Tech", "Other"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const filteredProjects = useMemo(() => activeFilter === filters[0] ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter]);

  return (
    <>
      <PageIntro
        eyebrow="Projects"
        icon={Code2} visualIcons={[Code2, Database, Workflow, ChartNoAxesColumnIncreasing]}
        title={<>Things I’ve <span className="text-cyan-400">built.</span></>}
        description="A collection of practical projects that solve real problems, explore new ideas, and strengthen my skills across full-stack, data, and systems development."
        stats={<div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="flex items-center gap-3 py-3"><Layers3 className="h-7 w-7 text-cyan-400" /><p><strong className="block text-xl text-white">6+</strong><span className="text-xs text-slate-400">Projects</span></p></div>
          <div className="flex items-center gap-3 px-4 py-3 sm:border-l sm:border-white/10"><Code2 className="h-7 w-7 text-cyan-400" /><p><strong className="block text-white">Fullstack</strong><span className="text-xs text-slate-400">Web · APIs · Data</span></p></div>
          <div className="flex items-center gap-3 px-4 py-3 sm:border-l sm:border-white/10"><Workflow className="h-7 w-7 text-cyan-400" /><p><strong className="block text-white">Real use cases</strong><span className="text-xs text-slate-400">Productivity · Health · Finance</span></p></div>
        </div>}
      />
      <section className="py-8 sm:py-10">
        <PageContainer>
          <div className="flex flex-wrap gap-2">{filters.map((filter) => <button key={filter} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${activeFilter === filter ? "border-cyan-400 bg-cyan-400 text-[#041116]" : "border-white/20 text-slate-200 hover:border-cyan-300 hover:text-cyan-200"}`}>{filter}</button>)}</div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filteredProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
        </PageContainer>
      </section>
      <section className="pb-12 sm:pb-16"><PageContainer><CalloutBanner icon={<Code2 className="h-10 w-10" />} title="Have a project idea?" description="I’m open to collaboration on impactful projects, research prototypes, and open-source contributions." href="/contact" action="Let’s build together" /></PageContainer></section>
    </>
  );
}

