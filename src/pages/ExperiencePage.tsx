import { Award, BriefcaseBusiness, CalendarDays, ChartNoAxesColumnIncreasing, Cloud, Code2, Landmark, Layers3 } from "lucide-react";
import BrandIcon from "../components/BrandIcon";
import TechnologyTag from "../components/TechnologyTag";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import StatItem from "../components/StatItem";
import CalloutBanner from "../components/CalloutBanner";

const roles = [
  {
    role: "Software Engineer",
    company: "Huawei Technologies",
    logo: "Huawei",
    location: "Lagos, Nigeria",
    dates: "Mar 2025 – Dec 2025",
    tags: ["JavaScript", "TQL", "Database", "Automation", "OWS"],
    points: [
      "Developed TQL and JavaScript automation scripts to streamline operational workflows.",
      "Created and managed databases in OWS (Operation Web Services).",
      "Diagnosed workflow issues and integrated automation and database solutions.",
      "Contributed to a 70% improvement in tenant service efficiency.",
    ],
  },
  {
    role: "Frontend Engineer",
    company: "TechCrush",
    logo: "TC",
    location: "Remote",
    dates: "Sep 2024 – Jan 2025",
    tags: ["React", "TypeScript", "Tailwind CSS", "Git"],
    points: [
      "Built and maintained responsive user interfaces with React and TypeScript.",
      "Implemented product features and reusable UI components.",
      "Collaborated with the team to improve user experience and performance.",
    ],
  },
  {
    role: "IT Support Engineer",
    company: "Gregory University",
    logo: "GU",
    location: "Abia, Nigeria",
    dates: "Nov 2021 – Apr 2022",
    tags: ["IT Support", "Troubleshooting", "System Setup", "User Support"],
    points: [
      "Provided technical support for academic and administrative systems.",
      "Diagnosed and resolved hardware and software issues for staff and students.",
      "Supported setup and maintenance of campus IT infrastructure.",
    ],
  },
];

const tools = ["React", "TypeScript", "JavaScript", "Node.js", "Python", "PostgreSQL", "MongoDB", "Supabase", "Git"];

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        eyebrow="Experience"
        icon={BriefcaseBusiness} visualIcons={[Database, Workflow, Cloud, Code2]}
        title={<>Professional experience building, delivering, and maintaining <span className="text-cyan-400">software.</span></>}
        description="A summary of my work experience across software development, frontend engineering, and IT support, with a focus on building useful systems, improving workflows, and delivering real impact."
        stats={<div className="grid grid-cols-2 sm:grid-cols-4">{[
          { icon: BriefcaseBusiness, value: "3", label: "Roles" },
          { icon: Code2, value: "3+", label: "Years of experience" },
          { icon: Layers3, value: "Fullstack", label: "Frontend · Backend · APIs" },
          { icon: ChartNoAxesColumnIncreasing, value: "70%", label: "Service efficiency improvement" },
        ].map((stat) => <StatItem key={stat.label} {...stat} />)}</div>}
      />

      <section className="py-10 sm:py-14">
        <PageContainer>
          <SectionHeading>Work experience</SectionHeading>
          <div className="relative mt-7 space-y-0 before:absolute before:bottom-6 before:left-[14px] before:top-5 before:w-px before:bg-cyan-300/40">
            {roles.map((role, index) => (
              <article key={role.role} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-3 pb-8 pl-10 sm:grid-cols-[64px_minmax(0,1fr)_200px] sm:gap-5 sm:pl-14">
                <span aria-hidden="true" className="absolute left-[8px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#06131a] shadow-[0_0_12px_rgba(34,211,238,.6)]" />
                <div aria-label={`${role.company} logo`} className="company-logo flex h-11 w-11 items-center justify-center self-start rounded-xl border border-cyan-200/35 bg-[#0a1b25] text-cyan-300 sm:h-14 sm:w-14">
                  {role.logo === "Huawei" ? <BrandIcon name="Huawei" className="h-8 w-8" /> : role.logo === "GU" ? <Landmark aria-hidden="true" className="h-7 w-7" /> : <span className="text-lg font-black tracking-tight"><span className="text-cyan-300">T</span><span className="text-white">C</span></span>}
                </div>
                <div className="border-b border-white/10 pb-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><h3 className="text-xl font-bold text-white sm:text-2xl">{role.role}</h3><p className="mt-1 font-medium text-slate-300">{role.company}<span className="mx-2 text-cyan-400">·</span>{role.location}</p></div>
                    <p className="inline-flex items-center gap-2 text-sm text-slate-400"><CalendarDays className="h-4 w-4 text-cyan-400" />{role.dates}</p>
                  </div>
                  <ul className="mt-4 space-y-2">{role.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />{point}</li>)}</ul>
                </div>
                <div className="col-start-2 flex flex-wrap content-start gap-2 sm:col-start-auto sm:justify-end">{role.tags.map((tag) => <TechnologyTag key={tag} name={tag} className="h-fit rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300" />)}</div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-y border-white/10 bg-[#07151d] py-10 sm:py-14">
        <PageContainer className="grid gap-10 lg:grid-cols-2">
          <article>
            <SectionHeading>Key achievement</SectionHeading>
            <div className="mt-6 flex items-center gap-6 rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-[#102630] to-[#081923] p-6 sm:p-8">
              <strong className="border-r border-cyan-300/50 pr-6 text-5xl font-bold text-cyan-400 sm:text-6xl">70%</strong>
              <p className="text-sm leading-6 text-slate-200 sm:text-base">Improvement in tenant service efficiency through automation and database solutions at Huawei.</p>
            </div>
          </article>
          <article>
            <SectionHeading>Tools & technologies</SectionHeading>
            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5">{tools.map((label) => <div key={label} className="flex flex-col items-center gap-2 rounded-xl border border-white/15 bg-[#0a1b25] p-3 text-xs text-slate-300"><BrandIcon name={label} className="h-7 w-7" />{label}</div>)}</div>
          </article>
        </PageContainer>
      </section>
      <section className="py-10 sm:py-14"><PageContainer><CalloutBanner icon={<Award className="h-10 w-10" />} title="Good work comes from useful systems." description="I enjoy building reliable software, improving workflows, and helping teams deliver better outcomes." href="/contact" action="Get in touch" /></PageContainer></section>
    </>
  );
}


