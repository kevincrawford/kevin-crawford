import { ArrowDown } from "lucide-react";
import { LinkedinIcon } from "./linkedin-icon";
import { VisuallyHidden } from "./visually-hidden";

const headingStyle = { fontSize: "clamp(3rem, 7vw, 5.5rem)" };

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div>
          <h1
            className="mb-8 leading-none font-outfit font-normal tracking-[-0.01em]"
            style={headingStyle}
          >
            <span className="block text-foreground">Kevin</span>
            <span className="block text-primary">Crawford</span>
          </h1>

          <p className="mb-3 tracking-widest uppercase text-xs text-muted-foreground font-inter font-medium">
            Senior Software Engineer&nbsp;·&nbsp;Full-Stack
            Architect&nbsp;·&nbsp;UX/UI Leader
          </p>

          <div className="my-8 w-12 h-0.5 bg-primary/40" />

          <p className="max-w-xl leading-[1.8] text-secondary-foreground font-inter font-light text-[1.0625rem]">
            I build modern, scalable software that transforms complex business
            requirements into intuitive digital experiences. With more than two
            decades of experience bridging technology and design, I lead
            initiatives from strategy through deployment.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 items-center">
            <a
              href="#about"
              className="px-6 py-3 text-sm tracking-wide transition-all duration-200 bg-primary text-primary-foreground font-inter font-medium rounded-[2px] hover:bg-sky-300"
            >
              Learn More
            </a>
            <a
              href="https://www.linkedin.com/in/kevincrawford1/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 text-sm tracking-wide transition-all duration-200 flex items-center gap-2 border border-primary/35 text-primary font-inter font-normal rounded-[2px] hover:border-primary hover:bg-primary/6"
            >
              <LinkedinIcon size={14} />
              LinkedIn
              <VisuallyHidden> (opens in new tab)</VisuallyHidden>
            </a>
          </div>
        </div>

        {/* Right: stat cards */}
        <div className="hidden lg:grid grid-cols-2 gap-4">
          {[
            { value: "20+", label: "Years of Experience" },
            { value: "Full-Stack", label: "Architecture & Development" },
            { value: "UX/UI", label: "Design Leadership" },
            { value: "Cloud", label: "Native Platforms" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-6 transition-all duration-300 bg-card/60 border border-white/6 rounded-[4px] hover:border-primary/20"
            >
              <p className="font-outfit text-[2rem] text-primary font-normal leading-none mb-2">
                {stat.value}
              </p>
              <p className="font-inter text-[0.78rem] text-muted-foreground font-normal leading-[1.4] tracking-[0.03em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary hover:text-sky-300 focus-visible:text-sky-300"
        aria-label="Scroll down to about section"
      >
        <span className="font-mono text-xs tracking-[0.15em]">
          SCROLL
        </span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
