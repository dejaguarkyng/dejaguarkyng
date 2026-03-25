import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center pt-14">
      <div className="max-w-5xl mx-auto px-5 py-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Left — text */}
          <div className="flex-1 text-center lg:text-left fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Technical Co-Founder @ Xentrius Ltd
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-3">
              Gbogr Benedict{" "}
              <span className="text-gold">Blessing</span>
            </h1>

            <p className="text-muted text-lg font-mono mb-6">
              Systems Architect &bull; Security Engineer &bull; Protocol Designer
            </p>

            <p className="text-dim leading-relaxed max-w-lg mb-8 mx-auto lg:mx-0">
              I build backend infrastructure for education, fintech, and
              government platforms. Not apps — the secure systems underneath
              them.
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-12">
              <Link
                href="/projects"
                className="px-5 py-2.5 bg-gold text-black text-sm font-semibold rounded-lg hover:bg-gold-hover transition-colors"
              >
                View Projects
              </Link>
              <Link
                href="/about"
                className="px-5 py-2.5 border border-border text-dim text-sm font-medium rounded-lg hover:border-gold/40 hover:text-white transition-colors"
              >
                About Me
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex gap-10 justify-center lg:justify-start">
              {[
                { value: "6+", label: "Systems" },
                { value: "6", label: "Chains" },
                { value: "3", label: "Sectors" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-gold">{s.value}</p>
                  <p className="text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — photo */}
          <div className="flex-shrink-0 fade-in" style={{ animationDelay: "0.15s" }}>
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border border-border">
              <Image
                src="/hero-avatar.jpg"
                alt="Gbogr Benedict Blessing"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs font-mono text-muted">
                  // building infrastructure, not apps
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
