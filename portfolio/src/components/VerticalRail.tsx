import Link from "next/link";
import { socials } from "@/data/portfolio";
import { FadeUp } from "./Motion";

export default function VerticalRail() {
  return (
    <aside className="fixed left-7 top-1/2 z-40 hidden -translate-y-1/2 xl:block" aria-label="Status rail">
      <FadeUp>
      <div className="group relative">
        <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-green/10 blur-2xl opacity-60 transition duration-500 group-hover:opacity-100" />
        <div className="hud-panel hud-corners flex w-[76px] flex-col items-center gap-6 px-3 py-5 transition duration-500 [animation:railFloat_5.5s_ease-in-out_infinite] hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-neon-strong">
        <div className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-green">
          <span className="block">01</span>
          <span className="block text-muted">Home</span>
        </div>
        <div className="flex flex-col gap-2" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((dot) => (
            <span
              key={dot}
              className={`h-1.5 w-1.5 rounded-full ${dot === 0 ? "animate-pulse bg-green shadow-[0_0_14px_rgba(91,255,74,0.9)]" : "bg-green/25 transition group-hover:bg-green/45"}`}
            />
          ))}
        </div>
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-green/40 to-transparent" />
        <p className="writing-mode-vertical rotate-180 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
          System Status: Optimal
        </p>
        <div className="flex flex-col gap-2">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-bg/35 text-muted transition duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-green hover:text-bg hover:shadow-neon focus:outline-none focus:ring-2 focus:ring-green/70"
              >
                <Icon size={16} />
              </Link>
            );
          })}
        </div>
      </div>
      </div>
      </FadeUp>
    </aside>
  );
}
