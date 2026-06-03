"use client";

import { Code2, Cloud, Layers, Palette, ShieldCheck, Users } from "lucide-react";

const areas = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "End-to-end application development spanning modern front-end frameworks, server-side runtimes, and database layers. Proficient in React, Next.js, Angular, Node.js, and TypeScript.",
    tags: ["React", "Next.js", "Node.js", "TypeScript", "Angular"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Cloud-native platform design, infrastructure-as-code, CI/CD pipelines, and containerized workloads. Experienced with AWS, Azure, and modern deployment toolchains.",
    tags: ["AWS", "Azure", "Docker", "CI/CD", "IaC"],
  },
  {
    icon: Layers,
    title: "System Architecture",
    description:
      "Enterprise-scale solution architecture, microservices design, API strategy, and modernization of legacy platforms. Focused on scalability, resilience, and maintainability.",
    tags: ["Microservices", "API Design", "Modernization", "Scalability"],
  },
  {
    icon: Palette,
    title: "Design Systems & UX",
    description:
      "Design system creation, component library development, and UX architecture that aligns user needs with business goals. Bridging design and engineering for consistent experiences.",
    tags: ["Design Systems", "Component Libraries", "UX Strategy", "Accessibility"],
  },
  {
    icon: ShieldCheck,
    title: "Auth & Identity",
    description:
      "Authentication and identity management solutions including OAuth 2.0, OIDC, SSO, and enterprise IAM integrations. Security-first approach to access management.",
    tags: ["OAuth 2.0", "OIDC", "SSO", "IAM", "Security"],
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description:
      "Cross-functional team leadership, engineering mentorship, agile delivery, and product innovation. Experienced translating complex requirements into executable technical strategy.",
    tags: ["Mentorship", "Agile", "Strategy", "Product Development"],
  },
];

export function Expertise() {
  return (
    <section
      id="expertise"
      className="bg-[#131a25] py-28 border-t border-white/4"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="mb-3 text-xs tracking-[0.2em] uppercase text-primary font-mono">
            02 / Expertise
          </p>
          <h2
            className="font-outfit font-normal text-foreground leading-[1.15]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Where I create
            <br />
            <span className="text-primary">the most value.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="p-8 group transition-all duration-300 bg-[#131a25] hover:bg-background"
              >
                <div className="mb-5 inline-flex items-center justify-center w-11 h-11 bg-primary/8 border border-primary/15 rounded-[4px]">
                  <Icon size={20} className="text-primary" aria-hidden="true" />
                </div>

                <h3 className="mb-3 font-inter font-medium text-base text-foreground leading-[1.4]">
                  {area.title}
                </h3>

                <p className="mb-5 font-inter font-light text-sm text-muted-foreground leading-[1.7]">
                  {area.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {area.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[0.7rem] text-primary bg-primary/6 border border-primary/12 rounded-[2px] px-2 py-[0.15rem] tracking-[0.03em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
