import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Layers3,
  Network,
  PenLine,
  Plane,
  Rocket,
  Settings2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import portrait from "../assets/images/Onuma-Hoodie-Cutout.png";
import CalloutBanner from "../components/CalloutBanner";
import ActionButton from "../components/ActionButton";
import InterestCard from "../components/InterestCard";
import PageContainer from "../components/PageContainer";
import SectionHeading from "../components/SectionHeading";
import StatItem from "../components/StatItem";
import usePortfolioData from "../hooks/usePortfolioData";

const interests = [
  { icon: Code2, title: "Software engineering" },
  { icon: Cloud, title: "Cloud computing" },
  { icon: Network, title: "Distributed systems" },
  { icon: ShieldCheck, title: "Cybersecurity" },
  { icon: Settings2, title: "Platform engineering" },
  { icon: BrainCircuit, title: "AI security & trustworthy AI" },
];

const facts = [
  "I enjoy building products that solve real problems.",
  "I’m curious about how systems scale and stay reliable.",
  "I like working at the intersection of engineering, data, and security.",
  "I’m a continuous learner, always exploring new tools, ideas, and research.",
  "I value collaboration, impact, and long-term growth.",
];

export default function AboutPage() {
  const { projects, yearsExperience } = usePortfolioData();
  return (
    <>
      <section className="about-hero relative overflow-hidden border-b border-white/10 pt-24 sm:pt-28">
        <PageContainer>
          <div className="grid items-start gap-8 sm:grid-cols-[1.1fr_0.9fr] sm:gap-6 lg:gap-8">
            <div className="relative z-10 pb-8 lg:py-10">
              <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-cyan-400">
                <UserRound aria-hidden="true" className="h-5 w-5" /> About me
              </p>
              <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Building useful software, exploring{" "}
                <span className="text-cyan-400">bigger questions.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                I’m Eleanya Onuma, a software engineer and research-focused
                builder. I design and build web applications, automate
                workflows, and work with data-driven systems. I’m also deepening
                my understanding of software engineering, cloud computing,
                distributed systems, and cybersecurity through my Master’s and
                future PhD journey.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionButton
                  href="Eleanya Gift Onuma_Software Engineer_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 text-sm"
                >
                  View Full Résumé
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </ActionButton>
                <ActionButton
                  href="/contact"
                  variant="secondary"
                  className="px-5 py-3 text-sm"
                >
                  Get in touch
                </ActionButton>
              </div>
            </div>
            <div className="about-hero-visual relative mx-auto w-full max-w-[580px] self-start">
              <div
                aria-hidden="true"
                className="about-portrait-backdrop absolute inset-x-6 bottom-0 top-10 rounded-t-[45%] rounded-b-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-500/20 to-blue-800/10 shadow-[0_0_80px_rgba(34,211,238,.16)]"
              />
              <img
                src={portrait}
                alt="Eleanya Onuma wearing a black hoodie"
                className="about-portrait relative z-10 mx-auto max-h-[530px] w-full self-start object-contain object-bottom"
              />
              <div className="about-hero-stats relative z-20 mt-4 w-full rounded-2xl border border-white/20 bg-[#0a1b25]/95 p-4 shadow-2xl backdrop-blur sm:absolute sm:bottom-8 sm:right-0 sm:top-auto sm:mt-0 sm:w-52 sm:max-w-none">
                <StatItem
                  icon={Code2}
                  value={`${yearsExperience}+`}
                  label="Years of experience"
                  variant="compact"
                  className="border-b border-white/10 py-3 first:pt-0"
                />
                <StatItem
                  icon={Layers3}
                  value={`${projects.length}`}
                  label="Projects built"
                  variant="compact"
                  className="border-b border-white/10 py-3"
                />
                <StatItem
                  icon={BookOpen}
                  value="1"
                  label="Master’s (ongoing)"
                  variant="compact"
                  className="pt-3"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-white/10 py-8 sm:py-10">
        <PageContainer className="grid gap-5 sm:grid-cols-[220px_1fr] sm:items-center">
          <SectionHeading>My story</SectionHeading>
          <p className="text-justify border-l border-cyan-300/40 pl-5 text-sm leading-7 text-slate-300 sm:text-base">
            My journey into tech started when I wanted to build a website for my
            blog. I couldn't afford to pay someone to build it for me, so I
            decided to learn how to do it myself. That decision introduced me to
            web development and sparked an interest that kept growing. I started
            with frontend development, gradually moved into backend development
            and eventually began building full applications and integrating AI
            into my projects. What started as a way to get my blog online became
            the foundation of my career in software engineering.
          </p>
        </PageContainer>
      </section>

      <section className="border-b border-white/10 py-10 sm:py-12">
        <PageContainer className="grid gap-8 md:grid-cols-2">
          <article className="border-b border-white/10 pb-7 md:border-b-0 md:border-r md:pb-0 md:pr-8">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Code2 className="h-7 w-7 text-cyan-400" /> What I do
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              I build and maintain web applications, automate processes,
              integrate services, and work with application data to deliver
              reliable solutions.
            </p>
          </article>
          <article>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <BookOpen className="h-7 w-7 text-cyan-400" /> What I’m exploring
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              I’m currently deepening my knowledge in software engineering,
              cloud computing, distributed systems, and cybersecurity, with a
              long-term goal of pursuing a PhD in Software Engineering.
            </p>
          </article>
        </PageContainer>
      </section>

      <section className="border-b border-white/10 py-10 sm:py-12">
        <PageContainer>
          <SectionHeading>Core interests</SectionHeading>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {interests.map((item) => (
              <InterestCard
                key={item.title}
                {...item}
                className="flex min-h-[132px] flex-col items-center justify-center p-4 text-center"
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="py-10 sm:py-12">
        <PageContainer className="grid gap-8 lg:grid-cols-2">
          <article className="border-b border-white/10 pb-8 lg:border-b-0 lg:border-r lg:pr-8">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <UserRound className="h-6 w-6 text-cyan-400" /> A few things about
              me
            </h2>
            <ul className="mt-5 space-y-3">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="flex gap-3 text-sm leading-6 text-slate-300"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-cyan-400"
                  />
                  {fact}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Rocket className="h-6 w-6 text-cyan-400" /> Beyond the code
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Outside of work and study, I enjoy reading, writing, exploring new
              technologies, and working on side projects. I also like sharing
              what I learn and documenting my engineering and research journey.
            </p>
            <div className="mt-5 grid grid-cols-4 gap-2">
              {[
                { icon: BookOpen, label: "Reading" },
                { icon: PenLine, label: "Writing" },
                { icon: Code2, label: "Building" },
                { icon: Plane, label: "Travel" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-[#0a1b25] p-3 text-xs text-slate-300"
                >
                  <Icon className="h-5 w-5 text-cyan-300" />
                  {label}
                </div>
              ))}
            </div>
          </article>
        </PageContainer>
      </section>

      <section className="pb-14 sm:pb-20">
        <PageContainer>
          <CalloutBanner
            icon={<Rocket className="h-10 w-10" />}
            title="Let’s build, research, or create together."
            description="I’m open to job opportunities, research collaboration, and impactful projects."
            href="/contact"
            action="Get in touch"
          />
        </PageContainer>
      </section>
    </>
  );
}
