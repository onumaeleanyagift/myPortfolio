import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  FlaskConical,
  GraduationCap,
  LayoutGrid,
  Mail,
  NotebookPen,
  UserRound,
} from "lucide-react";
import type { ProjectRecord } from "../hooks/usePortfolioData";
import { getProjectIcon } from "../hooks/usePortfolioData";
import ActionButton from "../components/ActionButton";
import BrandIcon from "../components/BrandIcon";
import PageContainer from "../components/PageContainer";
import TechnologyTag from "../components/TechnologyTag";

const homeLinks = [
  { label: "About Me", href: "/about", icon: UserRound },
  { label: "Experience", href: "/experience", icon: BriefcaseBusiness },
  { label: "Projects", href: "/projects", icon: LayoutGrid },
  { label: "Research", href: "/research", icon: FlaskConical },
  { label: "Writing", href: "/writing", icon: NotebookPen },
  { label: "Education", href: "/education", icon: GraduationCap },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function HomeProjectHighlights({
  projects,
}: {
  projects: ProjectRecord[];
}) {
  const featured =
    projects.find((project) =>
      /dominion city|ardenwell/i.test(project.title),
    ) ?? projects[0];
  const FeaturedIcon = featured ? getProjectIcon(featured) : LayoutGrid;

  return (
    <section className="home-feature-section bg-[#020c12] py-5 sm:py-6">
      <PageContainer>
        <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="quick-links-panel rounded-2xl border border-cyan-300/45 bg-gradient-to-br from-[#111d29] to-[#07131a] p-4">
            <h2 className="mb-2 text-lg font-bold text-white">Quick Links</h2>
            <nav aria-label="Page links">
              {homeLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="quick-link group flex items-center justify-between border-b border-white/10 py-[7px] text-sm text-white last:border-0 hover:text-cyan-300"
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      aria-hidden="true"
                      className="h-5 w-5 text-cyan-400"
                    />
                    {label}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1"
                  />
                </a>
              ))}
            </nav>
          </aside>

          {featured ? (
            <article className="featured-project relative isolate min-h-[300px] overflow-hidden rounded-2xl border border-cyan-200/35 bg-gradient-to-br from-[#0d1d29] via-[#0a1b25] to-[#07141e] p-5 sm:p-6">
              <div className="relative z-20 w-full max-w-none lg:w-[48%]">
                <p className="text-xs font-semibold text-white">
                  Featured Project
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-[1.08] text-white sm:text-[27px]">
                  {featured.title}
                </h2>
                <p className="featured-project-description mt-3 text-sm leading-[1.5] text-slate-200">
                  {featured.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(featured.technologies ?? []).slice(0, 4).map((name) => (
                    <TechnologyTag
                      key={name}
                      name={name}
                      className="tech-chip"
                      iconClassName="h-4 w-4"
                    />
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <ActionButton
                    href="/projects"
                    className="px-4 py-2.5 text-sm"
                  >
                    View Project{" "}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ActionButton>
                  {featured.github_url && (
                    <ActionButton
                      href={featured.github_url}
                      variant="secondary"
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 text-sm"
                    >
                      <BrandIcon name="GitHub" className="h-4 w-4" /> Source
                      Code
                    </ActionButton>
                  )}
                </div>
              </div>
              <div className="featured-project-visual absolute bottom-0 right-0 top-0 hidden w-[47%] items-center justify-center overflow-hidden rounded-l-[42px] border-l border-white/10 bg-[#0b1924] lg:flex">
                {featured.image_url ? (
                  <img
                    src={featured.image_url}
                    alt={`${featured.title} project preview`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#0b1924] p-8 text-center">
                    <FeaturedIcon
                      aria-hidden="true"
                      className="h-16 w-16 text-cyan-300"
                      strokeWidth={1.3}
                    />
                    <span className="text-lg font-semibold text-slate-200">
                      {featured.title}
                    </span>
                    <span className="text-sm text-slate-400">
                      {(featured.technologies ?? []).slice(0, 3).join(" · ")}
                    </span>
                  </div>
                )}
              </div>
            </article>
          ) : (
            <div className="featured-project flex min-h-52 items-center rounded-2xl p-6 text-slate-300">
              Add projects in the admin page to feature them here.
            </div>
          )}
        </div>
      </PageContainer>
    </section>
  );
}
