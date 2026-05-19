"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownRight, Crosshair, MapPin, Sparkles } from "lucide-react";
import { coreWeapons, focusItems, heroBadges } from "@/data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.45 + index * 0.12, duration: 0.55 },
  }),
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden pt-28 pb-20 lg:pt-32">
      <Image
        src="/assets/jungle-bg.png"
        alt=""
        fill
        priority
        className="-z-30 object-cover opacity-28"
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,var(--bg)_0%,rgba(2,6,4,0.82)_42%,rgba(2,6,4,0.36)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-bg to-transparent" />

      <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-[1440px] items-center gap-10 px-6 md:px-10 lg:grid lg:grid-cols-[minmax(0,0.82fr)_minmax(480px,1fr)] lg:px-16 xl:gap-16 xl:pl-32 2xl:pl-16">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-w-0"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-panel px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-green shadow-neon">
            <Sparkles size={14} />
            Systems Engineer &bull; Backend Architect &bull; Product Builder
          </div>
          <h1 className="mb-8 max-w-[700px] font-display text-[clamp(3.2rem,16vw,5.5rem)] uppercase leading-[0.88] tracking-[-0.055em] text-text lg:text-[clamp(4rem,5.9vw,6.9rem)] xl:max-w-[760px]">
            <span className="block">I Build</span>
            <span className="block">Intelligence</span>
            <span className="block max-w-full whitespace-normal text-green text-glow">That Empowers.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            Systems engineer focused on backend architecture, secure infrastructure, Web3 systems,
            school platforms, and production workflows institutions can rely on.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-green px-6 py-3 text-sm font-bold text-bg shadow-neon transition hover:bg-text focus:outline-none focus:ring-2 focus:ring-green/70"
            >
              Explore My Work
              <ArrowDownRight size={17} />
            </Link>
            <Link
              href="#experience"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-panel px-6 py-3 text-sm font-bold text-text transition hover:border-green hover:text-green focus:outline-none focus:ring-2 focus:ring-green/70"
            >
              View My Journey
            </Link>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden xl:grid">
            {heroBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="hud-panel rounded-2xl p-4">
                  <Icon className="mb-3 text-green" size={18} />
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {badge.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-text">{badge.value}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="relative z-0 min-w-0">
          <div className="relative mx-auto w-full max-w-[680px] lg:ml-auto">
          <div className="absolute -inset-5 -z-10 rounded-[44px] bg-[radial-gradient(circle_at_70%_45%,rgba(91,255,74,0.22),transparent_55%)] blur-2xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[1/1.03] w-full overflow-hidden rounded-[32px] border border-[var(--border)] bg-panel shadow-neon"
          >
            <motion.div
              animate={{ scale: [1, 1.035, 1], y: [0, -8, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src="/assets/hero-jaguar.png"
                alt="Cyber jungle jaguar with neon green eyes"
                fill
                priority
                className="object-cover object-right"
                sizes="(min-width: 1024px) 48vw, 100vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,4,0.18),rgba(2,6,4,0.02)_42%,rgba(2,6,4,0.72)_100%)]" />
            <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-bg/80 to-transparent" />
            <div className="absolute inset-0 bg-hud-grid bg-[size:34px_34px] opacity-20" />

            <motion.div
              custom={0}
              variants={cardVariants}
              initial="hidden"
              animate="show"
              className="hud-panel hud-corners absolute left-8 top-8 hidden w-full max-w-[260px] p-4 lg:block"
            >
              <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                <Crosshair size={14} /> Focus
              </p>
              <div className="space-y-2">
                {focusItems.map((item) => (
                  <p key={item} className="text-sm text-text">{item}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              custom={1}
              variants={cardVariants}
              initial="hidden"
              animate="show"
              className="hud-panel absolute bottom-8 left-8 hidden max-w-[280px] overflow-hidden rounded-2xl p-4 lg:block"
            >
              <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                <MapPin size={14} /> Location
              </p>
              <p className="mb-3 text-sm text-text">Somewhere in the Jungle</p>
              <div className="relative h-24 overflow-hidden rounded-xl border border-[var(--border)]">
                <Image src="/assets/world-map-hud.png" alt="" fill className="object-cover" sizes="280px" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            animate="show"
            className="hud-panel hud-corners absolute -bottom-6 right-8 hidden w-full max-w-[280px] p-4 xl:block"
          >
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
              Core Weapon
            </p>
            {coreWeapons.map((weapon) => (
              <p key={weapon} className="text-sm text-text">{weapon}</p>
            ))}
          </motion.div>

          <div className="mt-4 grid gap-4 lg:hidden">
            <div className="hud-panel hud-corners w-full p-4">
              <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                <Crosshair size={14} /> Focus
              </p>
              <div className="space-y-2">
                {focusItems.map((item) => (
                  <p key={item} className="text-sm text-text">{item}</p>
                ))}
              </div>
            </div>
            <div className="hud-panel overflow-hidden rounded-2xl p-4">
              <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                <MapPin size={14} /> Location
              </p>
              <p className="mb-3 text-sm text-text">Somewhere in the Jungle</p>
              <div className="relative h-24 overflow-hidden rounded-xl border border-[var(--border)]">
                <Image src="/assets/world-map-hud.png" alt="" fill className="object-cover" sizes="100vw" />
              </div>
            </div>
            <div className="hud-panel hud-corners w-full p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                Core Weapon
              </p>
              {coreWeapons.map((weapon) => (
                <p key={weapon} className="text-sm text-text">{weapon}</p>
              ))}
            </div>
          </div>

          <div className="mt-4 hidden lg:block xl:hidden">
            <div className="hud-panel hud-corners ml-auto w-full max-w-[280px] p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-green">
                Core Weapon
              </p>
              {coreWeapons.map((weapon) => (
                <p key={weapon} className="text-sm text-text">{weapon}</p>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
