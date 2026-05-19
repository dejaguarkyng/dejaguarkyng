"use client";

import { PawPrint } from "lucide-react";
import { experiences } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { FadeUp } from "./Motion";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="absolute left-0 top-16 -z-10 h-96 w-96 rounded-full bg-green/10 blur-3xl" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="03 / EXPERIENCE"
          title="Built through pressure."
          description="A focused path across systems ownership, backend architecture, product engineering, infrastructure, and secure workflows."
        />

        <div className="hud-panel rounded-3xl p-5 sm:p-8">
          <div className="relative">
            <div className="absolute left-5 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-green via-green/40 to-transparent sm:block" />
            <div className="space-y-5">
              {experiences.map((item, index) => (
                <FadeUp key={`${item.role}-${item.company}`} delay={index * 0.08}>
                  <article className="relative grid gap-4 rounded-2xl border border-[var(--border)] bg-panel-strong p-5 transition hover:border-[var(--border-strong)] sm:grid-cols-[3rem_1fr_auto] sm:p-6">
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-bg text-green shadow-neon">
                      <PawPrint size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text">{item.role}</h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-green">
                        {item.company}
                      </p>
                      <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">{item.description}</p>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-right">
                      {item.period}
                    </p>
                  </article>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
