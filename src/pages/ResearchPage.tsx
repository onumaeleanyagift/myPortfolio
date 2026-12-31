import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  FileText,
  FlaskConical,
  GraduationCap,
  Handshake,
  Layers3,
  Network,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react";
import CalloutBanner from "../components/CalloutBanner";
import InterestCard from "../components/InterestCard";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import SectionHeading from "../components/SectionHeading";

const interests = [
  { icon: Cloud, title: "Cloud-native systems" },
  { icon: Network, title: "Distributed systems" },
  { icon: ShieldCheck, title: "Cybersecurity" },
  { icon: Layers3, title: "Software architecture" },
  { icon: BrainCircuit, title: "AI security & trustworthy AI" },
  { icon: Workflow, title: "Platform engineering" },
];

const topics = [
  {
    icon: ShieldCheck,
    title: "Secure cloud-native systems",
    description:
      "Exploring secure software architectures, identity and access management, and security automation for cloud-native applications and infrastructure.",
    tags: ["Cloud Security", "IAM", "DevSecOps"],
  },
  {
    icon: Layers3,
    title: "Security and resilience in distributed systems",
    description:
      "Investigating how distributed applications can maintain security, reliability, fault tolerance, and consistent operation across interconnected environments.",
    tags: ["Distributed Systems", "Fault Tolerance", "Reliability"],
  },
  {
    icon: BrainCircuit,
    title: "AI security and trustworthy AI infrastructure",
    description:
      "Exploring security, reliability, and trust in AI-enabled systems, including the infrastructure used to develop, deploy, and operate AI applications.",
    tags: ["AI Security", "Trustworthy AI", "Infrastructure"],
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageIntro
        eyebrow="Research"
        icon={FlaskConical}
        visualIcons={[Code2, Cloud, ShieldCheck, Layers3]}
        title={
          <>
            Exploring reliable, secure, and scalable{" "}
            <span className="text-cyan-400">software systems.</span>
          </>
        }
        description="My research interests lie at the intersection of software engineering, cloud computing, distributed systems, and cybersecurity, with a focus on building secure, cloud-native, and trustworthy software systems."
      />
      <section className="border-b border-white/10 py-8 sm:py-10">
        <PageContainer>
          <div className="grid gap-3 sm:grid-cols-[280px_1fr] sm:items-center">
            <SectionHeading>Research interests</SectionHeading>
            <p className="border-l border-white/20 pl-5 text-sm text-slate-400 sm:text-base">
              Key areas I’m exploring through my studies, projects, and future
              research.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {interests.map((item) => (
              <InterestCard
                key={item.title}
                {...item}
                className="flex min-h-[125px] flex-col items-center justify-center p-4 text-center"
              />
            ))}
          </div>
        </PageContainer>
      </section>
      <section className="border-b border-white/10 py-8 sm:py-10">
        <PageContainer className="grid gap-8 md:grid-cols-2">
          <article className="border-b border-white/10 pb-7 md:border-b-0 md:border-r md:pb-0 md:pr-8">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <Target className="h-7 w-7 text-cyan-400" /> Research goal
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              To investigate software engineering methods and architectures that
              improve the security, reliability, and scalability of cloud-native
              and distributed systems. I’m particularly interested in secure
              infrastructure, distributed systems resilience, and the
              foundations needed to build trustworthy AI-powered applications.
            </p>
          </article>
          <article>
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
              <GraduationCap className="h-7 w-7 text-cyan-400" /> Current focus
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              I’m currently pursuing a Master of Information Technology
              (Software Engineering) at Miva Open University, and I’m planning
              to pursue a PhD in Software Engineering with a focus on cloud
              computing, distributed systems, and cybersecurity.
            </p>
          </article>
        </PageContainer>
      </section>
      <section className="py-10 sm:py-12">
        <PageContainer>
          <div className="mb-6 flex items-end justify-between gap-4">
            <SectionHeading>Potential research topics</SectionHeading>
            <a
              href="/contact"
              className="hidden items-center gap-2 text-sm text-slate-300 hover:text-cyan-300 sm:inline-flex"
            >
              Open to collaboration <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {topics.map(({ icon: Icon, title, description, tags }) => (
              <article
                key={title}
                className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-[#102630] to-[#081923] p-6"
              >
                <Icon className="h-8 w-8 text-cyan-400" />
                <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
      <section className="border-y border-white/10 bg-[#07151d] py-7 sm:py-9">
        <PageContainer className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            <FileText className="h-8 w-8 shrink-0 text-cyan-400" />
            <div>
              <h2 className="text-xl font-bold text-white">
                Publications & research outputs
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                Peer-reviewed publications, preprints, technical reports, and
                research artefacts will be added here as my work progresses.
              </p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-white/20 px-4 py-1.5 text-sm text-slate-300">
            Coming soon
          </span>
        </PageContainer>
      </section>
      <section className="py-10 sm:py-14">
        <PageContainer>
          <CalloutBanner
            icon={<Handshake className="h-10 w-10" />}
            title="Let’s collaborate on research."
            description="I’m open to research collaborations, academic projects, and meaningful discussion in my areas of interest."
            href="/contact"
            action="Get in touch"
          />
        </PageContainer>
      </section>
    </>
  );
}
