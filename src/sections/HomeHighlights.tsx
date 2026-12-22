import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FlaskConical, GraduationCap, LayoutGrid, Mail, NotebookPen, UserRound } from "lucide-react";
import TechnologyTag from "../components/TechnologyTag";
import BrandIcon from "../components/BrandIcon";
import PageContainer from "../components/PageContainer";

const homeLinks = [
  { label: "About Me", href: "/about", icon: UserRound },
  { label: "Experience", href: "/experience", icon: BriefcaseBusiness },
  { label: "Projects", href: "/projects", icon: LayoutGrid },
  { label: "Research", href: "/research", icon: FlaskConical },
  { label: "Writing", href: "/writing", icon: NotebookPen },
  { label: "Education", href: "/education", icon: GraduationCap },
  { label: "Contact", href: "/contact", icon: Mail },
];

export default function HomeHighlights() {
  return (
    <section className="home-feature-section bg-[#020c12] py-5 sm:py-6">
      <PageContainer>
        <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="quick-links-panel rounded-2xl border border-cyan-300/45 bg-gradient-to-br from-[#111d29] to-[#07131a] p-4">
            <h2 className="mb-2 text-lg font-bold text-white">Quick Links</h2>
            <nav aria-label="Page links">
              {homeLinks.map(({ label, href, icon: Icon }) => (
                <a key={href} href={href} className="quick-link group flex items-center justify-between border-b border-white/10 py-[7px] text-sm text-white last:border-0 hover:text-cyan-300">
                  <span className="flex items-center gap-3"><Icon aria-hidden="true" className="h-5 w-5 text-cyan-400" />{label}</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </nav>
          </aside>

          <article className="featured-project relative isolate min-h-[300px] overflow-hidden rounded-2xl border border-cyan-200/35 bg-gradient-to-br from-[#0d1d29] via-[#0a1b25] to-[#07141e] p-5 sm:p-6">
            <div className="relative z-20 max-w-[390px]">
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-white"><span className="text-slate-300">★</span> Featured Project</p>
              <h2 className="mt-3 text-2xl font-bold leading-[1.08] text-white sm:text-[27px]">Ardenwell Church<br className="hidden sm:block" /> Admin Portal</h2>
              <p className="mt-3 text-sm leading-[1.4] text-slate-200">A fullstack administration platform for church operations, reporting, member management, and performance tracking.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["React", "TypeScript", "Flask", "PostgreSQL"].map((name) => <TechnologyTag key={name} name={name} className="tech-chip" iconClassName="h-4 w-4" />)}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="button-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm" href="/projects">View Project <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
                <a className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-[#07131a]/70 px-4 py-2.5 text-sm font-semibold text-white hover:border-cyan-300" href="https://github.com/dominioncityalapere/dcalapere_webapp" target="_blank" rel="noreferrer"><BrandIcon name="GitHub" className="h-4 w-4" /> Source Code</a>
              </div>
            </div>

            <div aria-label="Church admin portal dashboard preview" className="admin-dashboard-preview absolute bottom-0 right-0 top-0 hidden w-[51%] overflow-hidden rounded-l-[42px] border-l border-cyan-200/20 bg-[#07131d] p-3 lg:block">
              <div className="dashboard-frame h-full overflow-hidden rounded-tl-3xl border border-slate-500/35 bg-[#0a1924] shadow-2xl">
                <div className="dashboard-topbar flex h-9 items-center justify-between border-b border-white/10 px-3 text-[9px] font-semibold text-slate-200"><span>△ Ardenwell</span><span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-rose-300" /><i className="h-1.5 w-1.5 rounded-full bg-amber-200" /><i className="h-1.5 w-1.5 rounded-full bg-cyan-300" /></span></div>
                <div className="grid h-[calc(100%-36px)] grid-cols-[76px_1fr]">
                  <div className="space-y-2 border-r border-white/10 p-2 text-[8px] text-slate-400"><div className="rounded bg-blue-400/20 px-2 py-1 text-blue-100">▦ Dashboard</div><div className="px-2">◷ Reports</div><div className="px-2">♙ Members</div><div className="px-2">▣ Events</div><div className="px-2">⚙ Settings</div></div>
                  <div className="p-3"><p className="text-xs font-semibold text-white">Dashboard</p><div className="mt-3 grid grid-cols-2 gap-2"><div className="rounded-lg bg-[#101f2c] p-2"><span className="text-[8px] text-slate-400">Total Members</span><strong className="mt-1 block text-sm text-white">1,248 <i className="text-[8px] text-emerald-400">↑ 6%</i></strong></div><div className="rounded-lg bg-[#101f2c] p-2"><span className="text-[8px] text-slate-400">Attendance</span><strong className="mt-1 block text-sm text-white">320 <i className="text-[8px] text-emerald-400">↑ 12%</i></strong></div></div><div className="mt-3 rounded-lg bg-[#101f2c] p-2"><div className="flex justify-between text-[8px] text-slate-400"><span>Attendance Trend</span><span>•••</span></div><svg className="mt-2 h-[92px] w-full overflow-visible" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78 C30 68 37 62 55 68 S78 45 98 55 S119 60 142 36 S176 50 193 38 S222 49 240 28 S276 34 300 12" fill="none" stroke="#60a5fa" strokeWidth="2" /><path d="M0 85H300" stroke="#334155" strokeWidth="1" /><circle cx="240" cy="28" r="3" fill="#dbeafe" /></svg></div></div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </PageContainer>
    </section>
  );
}
