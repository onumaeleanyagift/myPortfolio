import { ArrowUpRight, Code2, Github } from "lucide-react";
import TechnologyTag from "./TechnologyTag";

export type PortfolioProject = {
  title: string;
  description: string;
  technologies: string[];
  category: string;
  github?: string;
  live?: string;
  image?: string;
  status?: string | null;
};

export default function ProjectCard({
  project,
}: {
  project: PortfolioProject;
}) {
  const isInDevelopment =
    project.status?.trim().toLowerCase().replace(/[-_]/g, " ") ===
    "in development";
  return (
    <article className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-cyan-200/15 bg-[#0a1b25] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_20px_60px_rgba(0,0,0,.25)]">
      <div className="relative h-48 overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#102b3b] via-[#07151e] to-[#06131a]">
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="project-art flex h-full items-center justify-center">
            <Code2
              aria-hidden="true"
              className="h-14 w-14 text-cyan-300/85"
              strokeWidth={1.35}
            />
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-cyan-200/25 bg-[#06131a]/85 px-3 py-1 text-xs font-semibold text-cyan-100">
          {project.category}
        </span>
        {isInDevelopment && (
          <span className="absolute right-4 top-4 rounded-full border border-amber-300/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
            In Development
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="text-xl font-bold text-white">{project.title}</h2>
        <p className="project-card-description mt-2 min-h-[72px] flex-1 text-sm leading-6 text-slate-400">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechnologyTag key={technology} name={technology} />
          ))}
        </div>
        {(project.live || project.github) && (
          <div className="mt-5 flex flex-wrap gap-4 border-t border-white/10 pt-4">
            {project.live && (
              <a
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-cyan-100"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                View project{" "}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {project.github && (
              <a
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                Source code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
