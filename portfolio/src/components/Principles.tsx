"use client";

import { Quote } from "lucide-react";
import { principles } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import { FadeUp } from "./Motion";

export default function Principles() {
  return (
    <section id="principles" className="relative py-24 sm:py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(circle_at_50%_20%,rgba(91,255,74,0.1),transparent_42%)]" />
      <div className="section-shell">
        <SectionHeading
          eyebrow="05 / PRINCIPLES"
          title="No fake applause. Just operating rules."
          description="Founder principles shaped like testimonials because the work should speak cleanly."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map((principle, index) => (
            <FadeUp key={principle.title} delay={index * 0.08}>
              <article className="hud-panel relative min-h-64 overflow-hidden rounded-3xl p-6">
                <div className="absolute inset-0 bg-[url('/assets/leopard-texture.png')] bg-cover opacity-[0.045]" />
                <Quote className="relative mb-8 text-green" size={34} />
                <h3 className="relative text-2xl font-bold text-text">{principle.title}</h3>
                <p className="relative mt-5 text-sm leading-7 text-muted">{principle.text}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
