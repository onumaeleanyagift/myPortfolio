import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, CalendarDays, Cloud, Code2, GraduationCap, Layers3, Mail, Network, ShieldCheck, Workflow } from "lucide-react";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";

const posts = [
  { category: "Cloud & Systems", title: "A Practical Introduction to Cloud Computing for Developers", date: "Dec 5, 2026", time: "6 min read", icon: Cloud },
  { category: "Distributed Systems", title: "Key Concepts in Distributed Systems (with Simple Examples)", date: "Nov 28, 2026", time: "8 min read", icon: Network },
  { category: "Security", title: "Thinking About Security When Building Web Applications", date: "Nov 21, 2026", time: "6 min read", icon: ShieldCheck },
  { category: "Software Engineering", title: "My Development Workflow in 2026: Tools, Setup and Practices", date: "Nov 14, 2026", time: "5 min read", icon: Code2 },
  { category: "Product & Building", title: "From Requirements to Delivery: A Simple Approach That Works", date: "Nov 7, 2026", time: "6 min read", icon: Workflow },
  { category: "Career & Learning", title: "Lessons from My Journey So Far (as a Software Engineer)", date: "Oct 31, 2026", time: "5 min read", icon: GraduationCap },
];

const categories = ["All Posts", "Software Engineering", "Cloud & Systems", "Security", "Product & Building", "Career & Learning"];

export default function WritingPage() {
  const [category, setCategory] = useState(categories[0]);
  const [subscribed, setSubscribed] = useState(false);
  const visiblePosts = useMemo(() => category === categories[0] ? posts : posts.filter((post) => post.category === category), [category]);

  return (
    <>
      <PageIntro eyebrow="Writing" icon={BookOpen} visualIcons={[BookOpen, Code2, ShieldCheck, Layers3]} title={<>Ideas, lessons, and notes from my <span className="text-cyan-400">engineering journey.</span></>} description="I write about software engineering, building products, cloud computing, distributed systems, cybersecurity, and lessons from my work, study, and projects." />
      <section className="border-b border-white/10 py-5">
        <PageContainer className="flex flex-wrap gap-2">{categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold ${category === item ? "border-cyan-400 bg-cyan-400 text-[#041116]" : "border-white/20 text-slate-200 hover:border-cyan-300"}`}>{item}</button>)}</PageContainer>
      </section>
      <section className="py-9 sm:py-12">
        <PageContainer>
          <SectionHeading>Featured post</SectionHeading>
          <article className="featured-writing mt-5 relative isolate overflow-hidden rounded-2xl border border-cyan-200/30 bg-gradient-to-r from-[#102630] via-[#0a1b25] to-[#07131a] p-6 sm:p-8">
            <div className="relative z-10 max-w-2xl">
              <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">Software engineering</span>
              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">From idea to working product: lessons from building Dominion City Alapere</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">A look at the process, decisions, and lessons from building a full-stack church platform with reporting and member-focused features.</p>
              <p className="mt-5 flex items-center gap-4 text-xs text-slate-400"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" /> Dec 15, 2026</span><span>7 min read</span></p>
            </div>
            <Code2 aria-hidden="true" className="absolute -bottom-8 -right-4 -z-0 h-56 w-56 text-cyan-300/10 sm:right-8" strokeWidth={0.8} />
          </article>
          <div className="mb-5 mt-9 flex items-end justify-between"><SectionHeading>Recent articles</SectionHeading><span className="text-sm text-slate-500">{visiblePosts.length} posts</span></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map(({ icon: Icon, ...post }) => <article key={post.title} className="rounded-2xl border border-white/15 bg-[#0a1b25] p-5 transition hover:border-cyan-300/40"><Icon aria-hidden="true" className="mb-5 h-10 w-10 text-cyan-300" /><span className="rounded-full border border-cyan-200/20 px-2.5 py-1 text-xs text-cyan-100">{post.category}</span><h3 className="mt-3 font-bold leading-snug text-white">{post.title}</h3><p className="mt-4 flex items-center gap-3 text-xs text-slate-500"><span>{post.date}</span><span>·</span><span>{post.time}</span></p></article>)}
          </div>
        </PageContainer>
      </section>
      <section className="pb-12 sm:pb-16">
        <PageContainer>
          <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }} className="rounded-2xl border border-cyan-200/25 bg-gradient-to-r from-[#102630] to-[#07131a] p-5 sm:flex sm:items-center sm:gap-5 sm:p-7">
            <Mail aria-hidden="true" className="hidden h-10 w-10 shrink-0 text-cyan-300 sm:block" />
            <div className="flex-1"><h2 className="text-xl font-bold text-white">Get new posts in your inbox.</h2><p className="mt-2 text-sm text-slate-400">I share practical articles, project breakdowns, and lessons from my engineering journey.</p></div>
            <div className="mt-4 flex w-full flex-col gap-2 sm:mt-0 sm:max-w-md sm:flex-row"><label className="sr-only" htmlFor="writing-email">Email address</label><input id="writing-email" type="email" required placeholder="Enter your email" className="min-w-0 flex-1 rounded-xl border border-white/20 bg-[#06131a] px-4 py-3 text-sm text-white placeholder:text-slate-500" /><button className="button-primary px-5 py-3 text-sm" type="submit">Subscribe <ArrowRight className="ml-1 inline h-4 w-4" /></button></div>
            {subscribed && <p className="mt-3 text-xs text-cyan-200 sm:ml-3">Subscription form isn’t connected yet.</p>}
          </form>
        </PageContainer>
      </section>
    </>
  );
}

