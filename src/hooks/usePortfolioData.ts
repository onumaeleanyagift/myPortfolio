import { useEffect, useState } from "react";
import { fallbackExperience, fallbackProjects } from "../data/fallbackData";
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Church,
  Code2,
  FolderKanban,
  HeartPulse,
  Search,
} from "lucide-react";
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
  const details =
    `${project.title} ${project.description} ${(project.technologies ?? []).join(" ")}`.toLowerCase();
  if (/health|medical|wellness/.test(details)) return "Health Tech";
  if (/stock|finance|analytics|data analysis/.test(details))
    return "Data & Analytics";
  if (/church|full.?stack|fastapi|flask|supabase/.test(details))
    return "Fullstack";
  if (/web|website|react|next\.js|application|app/.test(details))
    return "Web Apps";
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
  if (/stock|finance|analytics|data analysis/.test(details))
    return ChartNoAxesColumnIncreasing;
  if (/church/.test(details)) return Church;
  if (/job|career/.test(details)) return Search;
  if (/project management|planning/.test(details)) return FolderKanban;
  if (/learning|education|analysis tool/.test(details)) return BookOpen;
  return Code2;
}

function yearsFromExperience(records: ExperienceRecord[]) {
  const DAY_IN_MS = 24 * 60 * 60 * 1000;
  const YEAR_IN_DAYS = 365.2425;
  const now = Date.now();

  const intervals = records
    .map((record) => {
      const start = record.start_date
        ? new Date(record.start_date).getTime()
        : NaN;

      const end = record.end_date ? new Date(record.end_date).getTime() : now;

      return { start, end };
    })
    .filter(
      ({ start, end }) =>
        Number.isFinite(start) && Number.isFinite(end) && start <= end,
    )
    .sort((a, b) => a.start - b.start);

  if (!intervals.length) return 0;

  let totalDays = 0;
  let currentStart = intervals[0].start;
  let currentEnd = intervals[0].end;

  for (const interval of intervals.slice(1)) {
    if (interval.start <= currentEnd) {
      currentEnd = Math.max(currentEnd, interval.end);
    } else {
      totalDays += currentEnd - currentStart;
      currentStart = interval.start;
      currentEnd = interval.end;
    }
  }

  totalDays += currentEnd - currentStart;

  return Math.floor(totalDays / (DAY_IN_MS * YEAR_IN_DAYS));
}

export default function usePortfolioData() {
  const [projects, setProjects] = useState<ProjectRecord[]>(
    fallbackProjects as ProjectRecord[],
  );
  const [experience, setExperience] = useState<ExperienceRecord[]>(
    fallbackExperience as ExperienceRecord[],
  );

  useEffect(() => {
    let active = true;

    async function loadPortfolioData() {
      const [projectResult, experienceResult] = await Promise.allSettled([
        getProjects(),
        getExperience(),
      ]);

      if (!active) return;

      if (projectResult.status === "fulfilled") {
        setProjects(projectResult.value as ProjectRecord[]);
      }

      if (experienceResult.status === "fulfilled") {
        setExperience(experienceResult.value as ExperienceRecord[]);
      }
    }

    void loadPortfolioData();

    return () => {
      active = false;
    };
  }, []);

  return {
    projects,
    experience,
    yearsExperience: yearsFromExperience(experience),
  };
}
