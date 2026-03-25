import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = projects[idx - 1];
  const next = projects[idx + 1];

  return (
    <div className="pt-14">
      <div className="max-w-3xl mx-auto px-5 py-20">
        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-muted hover:text-gold transition-colors text-sm mb-10"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All Projects
        </Link>

        {/* Header */}
        <div className="fade-in mb-12">
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d={project.icon} />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">{project.title}</h1>
          <p className="text-sm text-gold font-medium mb-3">{project.role}</p>
          <p className="text-dim leading-relaxed">{project.tagline}</p>

          <div className="flex flex-wrap gap-2 mt-5">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[11px] px-2 py-0.5 rounded-md bg-surface border border-border text-muted">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Overview */}
        <section className="mb-12 fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="bg-surface border border-border rounded-xl p-6">
            <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Overview
            </h2>
            <p className="text-sm text-dim leading-relaxed">{project.description}</p>
          </div>
        </section>

        {/* Highlights */}
        <section className="mb-12 fade-in" style={{ animationDelay: "0.15s" }}>
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Key Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2.5 bg-surface border border-border rounded-lg p-4">
                <svg className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-dim">{h}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Details */}
        <section className="mb-14 fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Technical Details
          </h2>
          <div className="space-y-0 border-l border-border ml-1">
            {project.details.map((d, i) => (
              <div key={i} className="flex items-start gap-3 pl-5 py-2.5 group">
                <span className="text-[11px] font-mono text-gold flex-shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-dim group-hover:text-white transition-colors">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Prev / Next */}
        <div className="flex justify-between pt-8 border-t border-border text-sm">
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="text-muted hover:text-gold transition-colors flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {prev.title}
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/projects/${next.slug}`} className="text-muted hover:text-gold transition-colors flex items-center gap-1.5">
              {next.title}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
