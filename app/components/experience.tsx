"use client";

import { ExternalLink, Briefcase } from "lucide-react";
import { LinkedinIcon } from "./linkedin-icon";
import { VisuallyHidden } from "./visually-hidden";

const highlights = [
  {
    period: "Recent",
    focus: "Full-Stack Web Applications",
    detail: "Scalable cloud-native platforms and enterprise modernization initiatives.",
  },
  {
    period: "Ongoing",
    focus: "Authentication Systems",
    detail: "Identity management, OAuth 2.0 / OIDC, and enterprise SSO integrations.",
  },
  {
    period: "Ongoing",
    focus: "Design Systems",
    detail: "Component libraries, token-based theming, and front-end architecture.",
  },
  {
    period: "Career-wide",
    focus: "Developer Tooling",
    detail: "Internal platforms, CI/CD infrastructure, and engineering productivity tooling.",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-background py-28 border-t border-white/4"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="mb-3 text-xs tracking-[0.2em] uppercase text-primary font-mono">
            03 / Experience
          </p>
          <h2
            className="font-outfit font-normal text-foreground leading-[1.15]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Two decades of
            <br />
            <span className="text-primary">focused impact.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Focus areas */}
          <div>
            <p className="mb-8 text-xs tracking-[0.15em] uppercase text-muted-foreground font-mono">
              Recent Focus Areas
            </p>
            <div className="space-y-0 border-l border-white/6">
              {highlights.map((h, i) => (
                <div key={i} className="pl-8 pb-8 relative group">
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1 -translate-x-1/2 transition-colors duration-200 group-hover:bg-sky-400 w-[7px] h-[7px] rounded-full bg-primary/35 border border-primary/50" />
                  <p className="mb-1 font-mono text-[0.7rem] text-primary tracking-widest uppercase">
                    {h.period}
                  </p>
                  <p className="mb-1 font-inter font-medium text-[0.95rem] text-foreground">
                    {h.focus}
                  </p>
                  <p className="font-inter font-light text-sm text-muted-foreground leading-[1.6]">
                    {h.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* LinkedIn CTA */}
          <div>
            <div className="p-8 bg-card/60 border border-border rounded-[4px]">
              <div className="mb-6 inline-flex items-center justify-center w-[52px] h-[52px] bg-primary/8 border border-primary/15 rounded-[4px]">
                <Briefcase size={22} className="text-primary" aria-hidden="true" />
              </div>

              <h3 className="mb-3 font-outfit text-2xl font-normal text-foreground">
                Full Career History
              </h3>

              <p className="mb-8 font-inter font-light text-[0.9375rem] text-muted-foreground leading-[1.7]">
                My complete work history — including roles, companies, projects, and
                recommendations — is available on LinkedIn. Twenty-plus years of software
                engineering, architecture, and leadership experience.
              </p>

              <a
                href="https://www.linkedin.com/in/kevincrawford1/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 text-sm transition-all duration-200 bg-primary text-primary-foreground font-inter font-medium rounded-[2px] hover:bg-sky-300"
              >
                <LinkedinIcon size={16} />
                View on LinkedIn
                <VisuallyHidden> (opens in new tab)</VisuallyHidden>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>

            {/* Stats strip */}
            <div className="mt-4 grid grid-cols-3 bg-card/60 border border-border rounded-[4px] overflow-hidden">
              {[
                { value: "20+", label: "Years" },
                { value: "Multi", label: "Industry Verticals" },
                { value: "E2E", label: "Product Ownership" },
              ].map((s, i) => (
                <div
                  key={i}
                  className={`p-5 text-center ${i < 2 ? "border-r border-white/5" : ""}`}
                >
                  <p className="font-outfit text-[1.4rem] font-normal text-primary leading-none">
                    {s.value}
                  </p>
                  <p className="mt-1 font-inter text-[0.7rem] text-muted-foreground tracking-[0.04em]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
