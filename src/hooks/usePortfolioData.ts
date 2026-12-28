import { useEffect, useState } from "react";
import { fallbackExperience, fallbackProjects } from "../data/fallbackData";
import { BookOpen, ChartNoAxesColumnIncreasing, Church, Code2, FolderKanban, HeartPulse, Search } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getExperience } from "../services/experience";
import { getProjects } from "../services/projects";

export type ProjectRecord = {
  id: string | number;
  title: string;
  description: string;
  image_url?: string | null;
  github_url?: string | null;
  live_url?: string | null;
  technologies?: string[] | null;
  status?: string | null;
  sort_order?: number;
};

export type ExperienceRecord = {
  id: string | number;
  company: string;
  role: string;
  location?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  description?: string[] | string | null;
  sort_order?: number;
};

export function getProjectCategory(project: ProjectRecord) {
  const details = `${project.title} ${project.description} ${(project.technologies ?? []).join(" ")}`.toLowerCase();
  if (/health|medical|wellness/.test(details)) return "Health Tech";
  if (/stock|finance|analytics|data analysis/.test(details)) return "Data & Analytics";
  if (/church|full.?stack|fastapi|flask|supabase/.test(details)) return "Fullstack";
  if (/web|website|react|next\.js|application|app/.test(details)) return "Web Apps";
  return "Other";
}

export function toPortfolioProject(project: ProjectRecord) {
  return {
    ...project,
    technologies: project.technologies ?? [],
    category: getProjectCategory(project),
    github: project.github_url ?? undefined,
    live: project.live_url ?? undefined,
    image: project.image_url ?? undefined,
  };
}

export function getProjectIcon(project: ProjectRecord): LucideIcon {
  const details = `${project.title} ${project.description}`.toLowerCase();
  if (/health|medical|wellness/.test(details)) return HeartPulse;
  if (/stock|finance|analytics|data analysis/.test(details)) return ChartNoAxesColumnIncreasing;
  if (/church/.test(details)) return Church;
  if (/job|career/.test(details)) return Search;
  if (/project management|planning/.test(details)) return FolderKanban;
  if (/learning|education|analysis tool/.test(details)) return BookOpen;
  return Code2;
}

function yearsFromExperience(records: ExperienceRecord[]) {
  const dates = records
    .map((record) => record.start_date ? new Date(record.start_date).getTime() : NaN)
    .filter(Number.isFinite);
  if (!dates.length) return 0;
  const earliest = Math.min(...dates);
  return Math.max(0, Math.floor((Date.now() - earliest) / (365.2425 * 24 * 60 * 60 * 1000)));
}

export default function usePortfolioData() {
  const [projects, setProjects] = useState<ProjectRecord[]>(fallbackProjects as ProjectRecord[]);
  const [experience, setExperience] = useState<ExperienceRecord[]>(fallbackExperience as ExperienceRecord[]);

  useEffect(() => {
    let active = true;
    Promise.all([getProjects(), getExperience()]).then(([projectRows, experienceRows]) => {
      if (!active) return;
      setProjects(projectRows as ProjectRecord[]);
      setExperience(experienceRows as ExperienceRecord[]);
    });
    return () => { active = false; };
  }, []);

  return { projects, experience, yearsExperience: yearsFromExperience(experience) };
}
