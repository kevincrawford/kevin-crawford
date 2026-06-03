import { CheckCircle2 } from "lucide-react";

const expertise = [
  "Full-Stack Application Development",
  "Front-End Architecture & Design Systems",
  "Cloud Architecture & DevOps",
  "Modern JavaScript & TypeScript Ecosystems",
  "React, Next.js, Angular & Node.js",
  "Authentication & Identity Management",
  "API Design & Integration",
  "User Experience Strategy",
  "Agile Product Development",
  "Technical Leadership & Mentorship",
];

const roles = [
  "Software Engineer",
  "Technical Lead",
  "Solution Architect",
  "UI Developer",
  "UX Architect",
  "Product Innovator",
];

export function About() {
  return (
    <section id="about" className="bg-background py-28">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="mb-3 text-xs tracking-[0.2em] uppercase text-primary font-mono">
            01 / About
          </p>
          <h2
            className="font-outfit font-normal text-foreground leading-[1.15]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Technology leader.
            <br />
            <span className="text-primary">Human-centered builder.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Bio column */}
          <div className="lg:col-span-3 space-y-6">
            <p className="font-inter font-light text-[1.0625rem] text-secondary-foreground leading-[1.8]">
              I&apos;m a Senior Software Engineer and technology leader with
              extensive experience designing and building enterprise-scale web
              applications.
            </p>
            <p className="font-inter font-light text-[1.0625rem] text-secondary-foreground leading-[1.8]">
              Throughout my career, I have worn many hats. This
              multidisciplinary background allows me to approach software
              development from both technical and human perspectives — bridging
              the gap between what&apos;s possible and what&apos;s meaningful.
            </p>

            {/* Roles */}
            <div className="pt-2">
              <p className="mb-4 text-xs tracking-[0.15em] uppercase text-muted-foreground font-mono">
                Roles I&apos;ve held
              </p>
              <div className="flex flex-wrap gap-2">
                {roles.map((r) => (
                  <span
                    key={r}
                    className="font-inter text-[0.8rem] font-normal text-secondary-foreground bg-primary/7 border border-primary/15 rounded-[2px] px-3 py-1"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <p className="pt-2 font-inter font-light text-[1.0625rem] text-secondary-foreground leading-[1.8]">
              I believe great software succeeds when robust engineering and
              exceptional user experiences are developed together rather than
              treated as separate disciplines.
            </p>
          </div>

          {/* Expertise list */}
          <div className="lg:col-span-2">
            <p className="mb-6 text-xs tracking-[0.15em] uppercase text-muted-foreground font-mono">
              Core Expertise
            </p>
            <ul className="space-y-3">
              {expertise.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-primary opacity-80"
                    aria-hidden="true"
                  />
                  <span className="font-inter font-normal text-[0.9rem] text-secondary-foreground leading-normal">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
