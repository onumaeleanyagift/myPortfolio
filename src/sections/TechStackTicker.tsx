import { useState } from "react";
import { Pause, Play } from "lucide-react";
import BrandIcon from "../components/BrandIcon";
import PageContainer from "../components/PageContainer";

const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Python",
  "Flask",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "Supabase",
  "AWS",
  "Git",
  "Tailwind CSS",
];

export default function TechStackTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section aria-label="Technologies I work with" className="tech-ticker py-2">
      <PageContainer className="tech-ticker-frame relative overflow-hidden border-y border-white/10 bg-[#111a28] py-4">
        <div className="tech-ticker-mask">
          <div className={`tech-ticker-track${isPaused ? " is-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="tech-ticker-group" aria-hidden={copy === 1}>
                {technologies.map((technology) => (
                  <span key={`${copy}-${technology}`} className="tech-ticker-item">
                    <BrandIcon name={technology} className="h-6 w-6 shrink-0" />
                    <span>{technology}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          aria-label={isPaused ? "Resume technology ticker" : "Pause technology ticker"}
          aria-pressed={isPaused}
          className="tech-ticker-toggle"
          onClick={() => setIsPaused((paused) => !paused)}
          type="button"
        >
          {isPaused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      </PageContainer>
    </section>
  );
}
