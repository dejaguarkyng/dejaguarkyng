"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActive("home");
        return;
      }

      const current = navLinks.reduce((selected, link) => {
        const section = document.getElementById(link.section);
        if (!section) return selected;

        const sectionTop = section.offsetTop - 140;
        return window.scrollY >= sectionTop ? link.section : selected;
      }, "home");

      setActive(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-black/45 backdrop-blur-2xl">
      <div className="section-shell flex h-20 items-center justify-between">
        <Link href="#home" className="group flex items-center gap-3" aria-label="Go to home">
          <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-panel-strong shadow-neon">
            <Image
              src="/assets/jg-portrait.jpeg"
              alt="Gbogr Benedict Blessing"
              fill
              className="object-cover object-[58%_38%]"
              sizes="48px"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-bg/45 to-transparent" />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-base font-bold leading-tight tracking-wide text-text">
              Gbogr Benedict Blessing
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
              dejaguarkyng
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--border)] bg-panel px-2 py-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors focus:outline-none focus:ring-2 focus:ring-green/70 ${
                active === link.section ? "text-green" : "text-muted hover:text-text"
              }`}
            >
              {link.label}
              {active === link.section ? (
                <span className="absolute inset-x-4 bottom-1 h-px bg-green shadow-[0_0_12px_rgba(91,255,74,0.9)]" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden rounded-full border border-[var(--border-strong)] bg-green px-5 py-2.5 text-sm font-bold text-bg shadow-neon transition hover:bg-text focus:outline-none focus:ring-2 focus:ring-green/70 sm:inline-flex"
          >
            Let&apos;s Connect
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-panel text-green focus:outline-none focus:ring-2 focus:ring-green/70 md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-panel-strong px-4 py-4 md:hidden">
          <nav className="mx-auto grid max-w-sm gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[var(--border)] px-4 py-3 text-sm uppercase tracking-[0.18em] text-muted transition hover:text-green focus:outline-none focus:ring-2 focus:ring-green/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
