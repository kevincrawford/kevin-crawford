import { ArrowUpRight } from "lucide-react";
import { LinkedinIcon } from "./linkedin-icon";
import { VisuallyHidden } from "./visually-hidden";

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#131a25] pt-28 pb-20 border-t border-white/4"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <p className="mb-3 text-xs tracking-[0.2em] uppercase text-primary font-mono">
            04 / Contact
          </p>
          <h2
            className="font-outfit font-normal text-foreground leading-[1.15]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Let&apos;s build something
            <br />
            <span className="italic text-primary">remarkable together.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-inter font-light text-[1.0625rem] text-secondary-foreground leading-[1.8] mb-10">
              I&apos;m open to discussing senior engineering roles, architectural consulting,
              leadership opportunities, and product collaborations. If you&apos;re working on
              something ambitious and need an experienced partner, reach out.
            </p>

            <div className="space-y-4">
              <a
                href="https://www.linkedin.com/in/kevincrawford1/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 group transition-all duration-200 bg-card/50 border border-white/6 rounded-[4px] hover:border-primary/25 hover:bg-card/80"
              >
                <div className="w-10 h-10 bg-primary/8 border border-primary/15 rounded-[4px] flex items-center justify-center shrink-0">
                  <LinkedinIcon size={18} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-inter font-medium text-sm text-foreground">
                    LinkedIn
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    linkedin.com/in/kevincrawford1
                  </p>
                </div>
                <VisuallyHidden> (opens in new tab)</VisuallyHidden>
                <ArrowUpRight
                  size={15}
                  className="text-primary"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* What I bring card */}
          <div className="p-8 bg-card/50 border border-white/6 rounded-[4px]">
            <p className="mb-6 text-xs tracking-[0.15em] uppercase text-muted-foreground font-mono">
              What I bring
            </p>
            <ul className="space-y-5">
              {[
                { heading: "Engineering depth", body: "Two decades of hands-on software engineering across the full stack — from UI components to cloud infrastructure." },
                { heading: "Strategic perspective", body: "Experience as an architect and technical lead means I can align implementation decisions with long-term product goals." },
                { heading: "Design sensibility", body: "A background in UX architecture ensures the systems I build are as intuitive as they are scalable." },
                { heading: "Clear communication", body: "Equally comfortable in a code review, a product workshop, or an executive briefing." },
              ].map((item) => (
                <li key={item.heading} className="flex gap-4">
                  <div className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-primary/50" />
                  <div>
                    <p className="font-inter font-medium text-sm text-foreground mb-[0.2rem]">
                      {item.heading}
                    </p>
                    <p className="font-inter font-light text-[0.85rem] text-muted-foreground leading-[1.6]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border">
          <p className="font-mono text-xs text-muted-foreground tracking-wider">
            © 2026 Kevin Crawford
          </p>
          <p className="font-mono text-xs text-muted-foreground tracking-wider">
            Senior Software Engineer · Full-Stack Architect · UX/UI Leader
          </p>
        </footer>
      </div>
    </section>
  );
}
