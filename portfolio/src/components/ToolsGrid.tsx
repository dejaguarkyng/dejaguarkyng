"use client";

import { tools } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { FadeUp } from "./Motion";

export default function ToolsGrid() {
  return (
    <section id="tools" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="04 / TOOLS & TECHNOLOGIES"
          title="The working arsenal."
          description="Tools chosen for shipping reliable products, not collecting badges."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <FadeUp key={tool.name} delay={index * 0.035}>
                <article className="group hud-panel rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-neon-strong">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border)] bg-bg-soft text-green transition group-hover:border-green group-hover:bg-green group-hover:text-bg">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-text">{tool.name}</h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {tool.level}
                  </p>
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
