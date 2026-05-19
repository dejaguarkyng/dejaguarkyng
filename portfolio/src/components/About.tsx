"use client";

import Image from "next/image";
import { stats } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { FadeUp } from "./Motion";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="absolute right-0 top-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-green/10 blur-3xl" />
      <div className="section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeUp>
            <div className="hud-panel relative min-h-[460px] overflow-hidden rounded-[2rem]">
              <Image
                src="/assets/jg-portrait.jpeg"
                alt="JG wearing a Jungle Grid hoodie"
                fill
                className="object-cover object-[58%_45%]"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,4,0.04),rgba(2,6,4,0.08)_42%,rgba(2,6,4,0.9)_100%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_54%_36%,transparent_0,rgba(91,255,74,0.08)_42%,rgba(2,6,4,0.44)_100%)]" />
              <div className="absolute inset-0 bg-hud-grid bg-[size:32px_32px] opacity-15" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-mono text-xs uppercase tracking-[0.28em] text-green">
                  Founder Signal
                </p>
                <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
                  Technical instinct, execution pressure, and systems thinking in the same frame.
                </p>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <SectionHeading
              eyebrow="01 / ABOUT"
              title="Builder. Systems Thinker. Relentless Executor."
              description="I build backend-heavy systems across education, Web3, compliance, and developer infrastructure. My work focuses on turning complex technical architecture into reliable products people can actually use."
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="hud-panel rounded-2xl p-5" style={{ animationDelay: `${index * 0.05}s` }}>
                    <Icon className="mb-4 text-green" size={22} />
                    <p className="font-display text-5xl leading-none tracking-wide text-text">{stat.value}</p>
                    <p className="mt-2 text-sm text-muted">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
