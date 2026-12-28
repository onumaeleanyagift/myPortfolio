import { ArrowUpRight, BookOpen, CalendarDays, Check, Code2, Cloud, GraduationCap, Layers3, Rocket, ShieldCheck } from "lucide-react";
import BrandIcon from "../components/BrandIcon";
import CalloutBanner from "../components/CalloutBanner";
import InterestCard from "../components/InterestCard";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";

const focusAreas = [
  { icon: Code2, title: "Software development", description: "Building scalable and maintainable applications." },
  { icon: Cloud, title: "Cloud computing", description: "Cloud concepts, deployment, and modern architectures." },
  { icon: ShieldCheck, title: "Cybersecurity", description: "Security fundamentals and secure software practices." },
  { icon: Layers3, title: "Distributed systems", description: "System design, scalability, and reliability." },
];

const courses = [
  { brand: "Python", name: "Python for Data Analysis", provider: "Coursera" },
  { brand: "React", name: "React – The Complete Guide", provider: "Udemy" },
  { brand: "AWS", name: "AWS Cloud Practitioner Essentials", provider: "AWS (Digital Training)" },
  { brand: "GitHub", name: "Version Control with Git and GitHub", provider: "GitHub Learning Lab" },
];

export default function EducationPage() {
  return (
    <>
      <PageIntro eyebrow="Education" icon={GraduationCap} visualIcons={[GraduationCap, BookOpen, Layers3, Code2]} title={<>My academic journey and continuous <span className="text-cyan-400">learning.</span></>} description="A blend of formal education, practical experience, and continuous learning, focused on building a strong foundation in software engineering and related areas." />
      <section className="border-b border-white/10 py-5">
        <PageContainer className="grid grid-cols-2 sm:grid-cols-4">{[
          { icon: GraduationCap, title: "Master’s", detail: "In progress" },
          { icon: Code2, title: "Software", detail: "Engineering focus" },
          { icon: Layers3, title: "Continuous", detail: "Learning" },
          { icon: BookOpen, title: "Building towards", detail: "A PhD" },
        ].map(({ icon: Icon, title, detail }) => <div key={title} className="flex items-center gap-3 border-r border-white/10 px-3 py-4 first:pl-0 even:border-r-0 sm:even:border-r last:border-r-0"><Icon className="h-7 w-7 shrink-0 text-cyan-400" /><p className="text-sm font-semibold text-white">{title}<span className="block text-xs font-normal text-slate-400">{detail}</span></p></div>)}</PageContainer>
      </section>
      <section className="py-8 sm:py-10">
        <PageContainer>
          <SectionHeading>Academic background</SectionHeading>
          <article className="mt-5 grid gap-5 rounded-2xl border border-cyan-200/25 bg-gradient-to-r from-[#102630] to-[#081923] p-5 sm:grid-cols-[140px_1fr] sm:items-center sm:p-7">
            <div className="flex aspect-square max-w-[140px] flex-col items-center justify-center rounded-2xl border border-white/20 bg-[#06131a] text-center"><GraduationCap aria-hidden="true" className="h-10 w-10 text-cyan-400" /><span className="mt-1 text-sm font-bold leading-tight text-white">MIVA</span><span className="text-xs uppercase tracking-widest text-slate-400">Open University</span></div>
            <div><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold text-white sm:text-2xl">Master of Information Technology</h2><p className="text-lg text-slate-300">Software Engineering</p></div><span className="rounded-full border border-cyan-300/40 px-3 py-1 text-xs text-cyan-200">In progress</span></div><p className="mt-3 flex items-center gap-2 text-sm text-slate-400"><CalendarDays className="h-4 w-4 text-cyan-300" /> Currently pursuing <span>·</span> Expected: 2027</p><p className="mt-3 text-sm leading-6 text-slate-300">A postgraduate program focused on software engineering, system design, software development, and emerging technologies in IT.</p></div>
          </article>
        </PageContainer>
      </section>
      <section className="border-y border-white/10 bg-[#07151d] py-8 sm:py-10">
        <PageContainer>
          <div className="flex items-end justify-between gap-4"><SectionHeading>Learning & development</SectionHeading><a href="/research" className="hidden items-center gap-2 text-sm text-slate-300 hover:text-cyan-300 sm:inline-flex">View learning path <ArrowUpRight className="h-4 w-4" /></a></div>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{focusAreas.map((area) => <InterestCard key={area.title} {...area} className="min-h-[150px]" />)}</div>
        </PageContainer>
      </section>
      <section className="py-8 sm:py-10">
        <PageContainer>
          <SectionHeading>Certifications & courses</SectionHeading>
          <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/15 bg-[#0a1b25] px-4">
            {courses.map(({ brand, name, provider }) => <div key={name} className="flex items-center gap-3 py-3 sm:gap-5"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#06131a]"><BrandIcon name={brand} className="h-7 w-7" /></span><div className="min-w-0 flex-1"><h3 className="font-semibold text-white">{name}</h3><p className="text-sm text-slate-400">{provider}</p></div><span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-xs text-slate-300"><Check className="h-3.5 w-3.5 text-cyan-300" /> Completed</span></div>)}
          </div>
        </PageContainer>
      </section>
      <section className="pb-12 sm:pb-16"><PageContainer><CalloutBanner icon={<Rocket className="h-10 w-10" />} title="Always learning, always building." description="I’m committed to continuous learning, professional development, and staying up to date with new technologies." href="/research" action="See my learning path" /></PageContainer></section>
    </>
  );
}

