import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

export default function ContactCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="section-shell">
        <div className="hud-panel relative min-h-[420px] overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-14">
          <Image
            src="/assets/footer-panther.png"
            alt="Panther silhouette in a neon green cyber jungle"
            fill
            className="object-cover object-center opacity-70"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--bg)_0%,rgba(2,6,4,0.9)_38%,rgba(2,6,4,0.28)_100%)]" />
          <div className="relative max-w-2xl">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.32em] text-green">
              Contact
            </p>
            <h2 className="font-display text-6xl leading-none tracking-wide text-text sm:text-7xl">
              Let&apos;s build something wild.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted">
              Open to collaborations, partnerships, technical conversations, and serious product
              opportunities.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="mailto:deinvinciblekyng.1@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green px-6 py-3 text-sm font-bold text-bg shadow-neon transition hover:bg-text focus:outline-none focus:ring-2 focus:ring-green/70"
              >
                Start a Conversation
                <ArrowUpRight size={17} />
              </Link>
              <Link
                href="https://github.com/dejaguarkyng"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-panel px-6 py-3 text-sm font-bold text-text transition hover:border-green hover:text-green focus:outline-none focus:ring-2 focus:ring-green/70"
              >
                <Github size={17} />
                View GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
