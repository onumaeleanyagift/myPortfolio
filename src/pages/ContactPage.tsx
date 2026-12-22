import { useState, type FormEvent } from "react";
import { ArrowUpRight, BriefcaseBusiness, Code2, Github, GraduationCap, Handshake, Lightbulb, Mail, MapPin, Mic2, Linkedin, Send } from "lucide-react";
import PageContainer from "../components/PageContainer";
import PageIntro from "../components/PageIntro";
import CalloutBanner from "../components/CalloutBanner";

const contactTypes = [
  { icon: BriefcaseBusiness, title: "Job opportunities", text: "Full-time, research, or contract roles" },
  { icon: Handshake, title: "Collaborations", text: "Research, open source, or product ideas" },
  { icon: Mic2, title: "Speaking", text: "Talks, panels, and tech events" },
  { icon: GraduationCap, title: "Supervision", text: "Student projects and mentorship" },
  { icon: Lightbulb, title: "Other enquiries", text: "General questions and partnerships" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch("https://getform.io/f/bolomgza", { method: "POST", body: new FormData(form) });
      if (!response.ok) throw new Error("The message could not be sent.");
      setSubmitted(true);
      form.reset();
    } catch {
      setError("The message could not be sent right now. Please email me directly.");
    }
  };

  return (
    <>
      <PageIntro eyebrow="Contact" icon={Mail} visualIcons={[Mail, Handshake, Code2, Mic2]} title={<>Let’s connect and build something <span className="text-cyan-400">meaningful.</span></>} description="I’m open to job opportunities, research collaborations, project ideas, speaking, and other meaningful conversations in software engineering and technology." />
      <section className="border-b border-white/10 py-5 sm:py-7"><PageContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{contactTypes.map(({ icon: Icon, title, text }) => <article key={title} className="border-b border-white/10 pb-3 last:border-0 sm:border-r sm:px-4 sm:pb-0 sm:last:border-0"><Icon className="h-7 w-7 text-cyan-400" /><h2 className="mt-2 font-bold text-white">{title}</h2><p className="mt-1 text-xs leading-5 text-slate-400">{text}</p></article>)}</PageContainer></section>
      <section className="py-9 sm:py-12">
        <PageContainer className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="text-3xl font-bold text-white">Send me a message</h2><span className="mt-3 block h-1 w-12 rounded bg-cyan-400" />
            <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-[#102630] to-[#07131a] p-5 sm:p-7">
              <div><label className="mb-2 block text-sm font-semibold text-slate-200" htmlFor="contact-name">Your name <span className="text-cyan-300">*</span></label><input className="contact-input" id="contact-name" name="name" autoComplete="name" required placeholder="Enter your name" /></div>
              <div><label className="mb-2 block text-sm font-semibold text-slate-200" htmlFor="contact-email">Your email <span className="text-cyan-300">*</span></label><input className="contact-input" id="contact-email" name="email" type="email" autoComplete="email" required placeholder="Enter your email" /></div>
              <div><label className="mb-2 block text-sm font-semibold text-slate-200" htmlFor="contact-subject">Subject <span className="text-cyan-300">*</span></label><select className="contact-input" id="contact-subject" name="subject" defaultValue="" required><option value="" disabled>Select a subject</option><option>Job opportunity</option><option>Research collaboration</option><option>Project enquiry</option><option>Speaking</option><option>Other</option></select></div>
              <div><label className="mb-2 block text-sm font-semibold text-slate-200" htmlFor="contact-message">Message <span className="text-cyan-300">*</span></label><textarea className="contact-input min-h-36 resize-y" id="contact-message" name="message" required placeholder="Tell me about your idea, opportunity, or question..." /></div>
              <button className="button-primary flex w-full items-center justify-center gap-2 px-5 py-3 font-bold" type="submit"><Send aria-hidden="true" className="h-4 w-4" /> Send message</button>
              {submitted && <p role="status" className="text-sm text-cyan-200">Thanks for reaching out. Your message was sent.</p>}
              {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
            </form>
          </div>
          <aside className="border-l border-white/10 pl-0 lg:pl-8">
            <h2 className="text-3xl font-bold text-white">Get in touch</h2><span className="mt-3 block h-1 w-12 rounded bg-cyan-400" />
            <div className="mt-6 space-y-5">
              <a className="contact-detail" href="mailto:onumaeleanyagift@gmail.com"><span className="contact-icon"><Mail /></span><span><strong>Email</strong><small>onumaeleanyagift@gmail.com</small></span></a>
              <div className="contact-detail"><span className="contact-icon"><MapPin /></span><span><strong>Location</strong><small>Nigeria</small></span></div>
              <a className="contact-detail" href="https://onumaeleanya.vercel.app/" target="_blank" rel="noreferrer"><span className="contact-icon"><Code2 /></span><span><strong>Portfolio</strong><small>onumaeleanya.vercel.app</small></span><ArrowUpRight className="ml-auto h-4 w-4" /></a>
              <a className="contact-detail" href="https://github.com/onumaeleanyagift" target="_blank" rel="noreferrer"><span className="contact-icon"><Github /></span><span><strong>GitHub</strong><small>github.com/onumaeleanyagift</small></span><ArrowUpRight className="ml-auto h-4 w-4" /></a>
              <a className="contact-detail" href="https://www.linkedin.com/in/onumajnr/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin /></span><span><strong>LinkedIn</strong><small>linkedin.com/in/onumajnr</small></span><ArrowUpRight className="ml-auto h-4 w-4" /></a>
            </div>
          </aside>
        </PageContainer>
      </section>
      <section className="pb-12 sm:pb-16"><PageContainer><CalloutBanner icon={<Code2 className="h-10 w-10" />} title="Interested in working together?" description="I’m always open to discussing new opportunities, research work, product ideas, or impactful projects." href="mailto:onumaeleanyagift@gmail.com" action="Let’s talk" /></PageContainer></section>
    </>
  );
}

