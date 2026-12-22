import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiCoursera,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiHuawei,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiUdemy,
} from "react-icons/si";

const brands: Record<string, { icon: IconType; color: string }> = {
  aws: { icon: FaAws, color: "#ff9900" },
  coursera: { icon: SiCoursera, color: "#0056d2" },
  fastapi: { icon: SiFastapi, color: "#009688" },
  flask: { icon: SiFlask, color: "#e2e8f0" },
  git: { icon: SiGit, color: "#f05032" },
  github: { icon: SiGithub, color: "#e2e8f0" },
  huawei: { icon: SiHuawei, color: "#cf0a2c" },
  javascript: { icon: SiJavascript, color: "#f7df1e" },
  mongodb: { icon: SiMongodb, color: "#47a248" },
  "next.js": { icon: SiNextdotjs, color: "#e2e8f0" },
  "node.js": { icon: SiNodedotjs, color: "#339933" },
  postgresql: { icon: SiPostgresql, color: "#4169e1" },
  python: { icon: SiPython, color: "#3776ab" },
  react: { icon: SiReact, color: "#61dafb" },
  supabase: { icon: SiSupabase, color: "#3fcf8e" },
  "tailwind css": { icon: SiTailwindcss, color: "#06b6d4" },
  typescript: { icon: SiTypescript, color: "#3178c6" },
  udemy: { icon: SiUdemy, color: "#a435f0" },
};

export default function BrandIcon({ name, className = "" }: { name: string; className?: string }) {
  const brand = brands[name.toLowerCase()];
  if (!brand) return null;
  const Icon = brand.icon;
  return <Icon aria-hidden="true" className={`brand-icon ${className}`.trim()} data-brand={name.toLowerCase()} style={{ color: brand.color }} />;
}
