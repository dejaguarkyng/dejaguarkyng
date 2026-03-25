import Link from "next/link";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="pt-14">
      <div className="max-w-5xl mx-auto px-5 py-20">
        {/* Header */}
        <div className="mb-14 fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold mb-1 tracking-tight">
            Selected <span className="text-gold">Projects</span>
          </h1>
          <p className="text-muted text-sm max-w-lg">
            Real systems in active development. Each one solves a real problem — from
            school operations to national compliance.
          </p>
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block bg-surface border border-border rounded-xl p-5 sm:p-6 hover:border-gold/30 transition-colors fade-in"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                {/* Icon */}
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={project.icon} />
                  </svg>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-base font-semibold text-white group-hover:text-gold transition-colors">
                      {project.title}
                    </h2>
                    <svg
                      className="w-4 h-4 text-muted group-hover:text-gold group-hover:translate-x-0.5 transition-all flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{project.tagline}</p>
                </div>

                {/* Tags — desktop only */}
                <div className="hidden lg:flex gap-2 flex-shrink-0">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-bg border border-border text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
