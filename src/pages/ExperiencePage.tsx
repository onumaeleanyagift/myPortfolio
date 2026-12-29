import {
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Cloud,
  Code2,
  Database,
  Layers3,
  Workflow,
} from "lucide-react";
import techCrushLogo from "../assets/images/techcrush-logo.png";
import gregoryLogo from "../assets/images/gregory-university-logo.png";
import bluShuesLogo from "../assets/images/blushues-logo.png";
import wordpressLogo from "../assets/images/wordpress-logo.png";
import BrandIcon from "../components/BrandIcon";
import TechnologyTag from "../components/TechnologyTag";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";
import StatItem from "../components/StatItem";
import CalloutBanner from "../components/CalloutBanner";
import usePortfolioData from "../hooks/usePortfolioData";

const tools = [
  "React",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Python",
  "Flask",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "WordPress",
];

function formatDate(value?: string | null) {
  if (!value) return "Present";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function inferRoleTags(role: {
  role: string;
  description?: string[] | string | null;
}) {
  const text =
    `${role.role} ${Array.isArray(role.description) ? role.description.join(" ") : (role.description ?? "")}`.toLowerCase();
  return [
    "WordPress",
    "JavaScript",
    "TypeScript",
    "React",
    "Python",
    "PostgreSQL",
    "Supabase",
    "HTML",
    "CSS",
    "Automation",
    "TQL",
    "OWS",
    "IT Support",
  ]
    .filter((technology) => text.includes(technology.toLowerCase()))
    .slice(0, 5);
}

export default function ExperiencePage() {
  const { experience, yearsExperience } = usePortfolioData();
  const roles = experience.map((record) => ({
    ...record,
    dates: `${formatDate(record.start_date)} – ${formatDate(record.end_date)}`,
    tags: inferRoleTags(record),
    points: Array.isArray(record.description)
      ? record.description
      : record.description
        ? [record.description]
        : [],
  }));
  const experienceLabel = `${yearsExperience}+`;
  return (
    <>
      <PageIntro
        eyebrow="Experience"
        className="experience-page-intro"
        descriptionClassName="experience-intro-description"
        icon={BriefcaseBusiness}
        visualIcons={[Database, Workflow, Cloud, Code2]}
        title={
          <>
            Professional experience building, delivering, and maintaining{" "}
            <span className="text-cyan-400">software.</span>
          </>
        }
        description={`I have ${experienceLabel} years of practical experience in web development, automation, database management, and system troubleshooting, alongside earlier IT support work.`}
        stats={
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {[
              {
                icon: BriefcaseBusiness,
                value: `${roles.length}`,
                label: "Roles",
              },
              {
                icon: Code2,
                value: experienceLabel,
                label: "Years of experience",
              },
              {
                icon: Layers3,
                value: "Fullstack",
                label: "Frontend · Backend · APIs",
              },
              {
                icon: ChartNoAxesColumnIncreasing,
                value: "Impact",
                label: "Workflow automation",
              },
            ].map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        }
      />

      <section className="experience-list-section py-10 sm:py-14">
        <PageContainer>
          <SectionHeading>Work experience</SectionHeading>
          <div className="relative mt-7 space-y-0 before:absolute before:bottom-6 before:left-[14px] before:top-5 before:w-px before:bg-cyan-300/40">
            {roles.map((role) => (
              <article
                key={`${role.company}-${role.role}`}
                className="experience-role relative grid grid-cols-[44px_minmax(0,1fr)] gap-3 pb-8 pl-10 lg:grid-cols-[64px_minmax(0,1fr)_200px] lg:gap-5 lg:pl-14"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-[8px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#06131a] shadow-[0_0_12px_rgba(34,211,238,.6)]"
                />
                <div
                  aria-label={`${role.company} logo`}
                  className="company-logo flex h-11 w-11 items-center justify-center self-start rounded-xl border border-cyan-200/35 bg-[#0a1b25] text-cyan-300 sm:h-14 sm:w-14"
                >
                  {/huawei/i.test(role.company) ? (
                    <span className="huawei-brand-tile">
                      <BrandIcon name="Huawei" className="h-8 w-8" />
                    </span>
                  ) : /techcrush/i.test(role.company) ? (
                    <img
                      src={techCrushLogo}
                      alt="TechCrush"
                      className="company-logo-image"
                    />
                  ) : /gregory/i.test(role.company) ? (
                    <img
                      src={gregoryLogo}
                      alt="Gregory University"
                      className="company-logo-image"
                    />
                  ) : /blushues/i.test(role.company) ? (
                    <img
                      src={bluShuesLogo}
                      alt="BluShues"
                      className="company-logo-image"
                    />
                  ) : (
                    <Code2 aria-hidden="true" className="h-7 w-7" />
                  )}
                </div>
                <div className="border-b border-white/10 pb-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {role.role}
                      </h3>
                      <p className="mt-1 font-medium text-slate-300">
                        {role.company}
                        <span className="mx-2 text-cyan-400">·</span>
                        {role.location}
                      </p>
                    </div>
                    <p className="inline-flex items-center gap-2 text-sm text-slate-400">
                      <CalendarDays className="h-4 w-4 text-cyan-400" />
                      {role.dates}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-6 text-slate-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span className="experience-description-copy">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="experience-role-tools col-start-2 flex flex-wrap content-start gap-2 lg:col-start-auto lg:justify-end">
                  {role.tags.map((tag) => (
                    <TechnologyTag
                      key={tag}
                      name={tag}
                      className="h-fit rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300"
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-y border-white/10 bg-[#07151d] py-10 sm:py-14">
        <PageContainer className="grid gap-10 lg:grid-cols-2">
          <article>
            <SectionHeading>Selected contribution</SectionHeading>
            <div className="mt-6 flex items-center gap-6 rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-[#102630] to-[#081923] p-6 sm:p-8">
              <strong className="border-r border-cyan-300/50 pr-6 text-3xl font-bold text-cyan-400 sm:text-4xl">
                OWS
              </strong>
              <p className="text-sm leading-6 text-slate-200 sm:text-base">
                At Huawei, I automated tasks and maintained databases to support
                tenant operations and improve workflow reliability.
              </p>
            </div>
          </article>
          <article>
            <SectionHeading>Tools & technologies</SectionHeading>
            <div className="experience-tools-grid mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4">
              {tools.map((label) => (
                <div
                  key={label}
                  className="flex min-h-[96px] flex-col items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0a1b25] p-3 text-center text-xs text-slate-300"
                >
                  {label === "WordPress" ? (
                    <img
                      src={wordpressLogo}
                      alt="WordPress"
                      className="experience-tool-logo h-7 w-7"
                    />
                  ) : (
                    <BrandIcon name={label} className="h-7 w-7" />
                  )}
                  {label}
                </div>
              ))}
            </div>
          </article>
        </PageContainer>
      </section>
      <section className="py-10 sm:py-14">
        <PageContainer>
          <CalloutBanner
            icon={<Award className="h-10 w-10" />}
            title="Good work comes from useful systems."
            description="I enjoy building reliable software, improving workflows, and helping teams deliver better outcomes."
            href="/contact"
            action="Get in touch"
          />
        </PageContainer>
      </section>
    </>
  );
}
