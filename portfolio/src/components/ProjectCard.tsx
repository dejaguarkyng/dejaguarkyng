"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group hud-panel overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-neon-strong"
    >
      <div className="relative h-64 overflow-hidden border-b border-[var(--border)] bg-bg-soft">
        <Image
          src={project.image}
          alt={`${project.title} project visual`}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        {project.logo ? (
          <div className="absolute left-5 top-5 flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-bg/80 p-2 shadow-neon backdrop-blur-md">
            <Image
              src={project.logo}
              alt={`${project.title} logo`}
              width={56}
              height={56}
              className="h-full w-full object-contain"
            />
          </div>
        ) : null}
      </div>
      <div className="p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="font-display text-4xl tracking-wide text-text">{project.title}</h3>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-green transition group-hover:border-green group-hover:bg-green group-hover:text-bg">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="min-h-14 text-sm leading-7 text-muted">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-green"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
