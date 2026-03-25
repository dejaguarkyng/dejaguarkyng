import Image from "next/image";

const expertise = [
  { title: "Backend Architecture", desc: "Designing multi-tenant, role-based platform backends" },
  { title: "Cryptography & Key Management", desc: "PIN-based AES encryption, zero PIN storage, server-side only" },
  { title: "Custodial Wallet Systems", desc: "Wallet management, approval flows, embeddable SDKs" },
  { title: "Secure Auth & Recovery", desc: "Session management, trusted devices, dual-channel OTP" },
  { title: "SDK & Widget Design", desc: "JavaScript SDKs and embeddable widgets for third-party platforms" },
  { title: "Privacy-Preserving Audit", desc: "Append-only stores, Merkle logging, pseudonymous identifiers" },
];

export default function AboutPage() {
  return (
    <div className="pt-14">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 py-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Photo side */}
          <div className="flex-shrink-0 fade-in">
            <div className="relative w-64 h-80 rounded-2xl overflow-hidden border border-border">
              <Image
                src="/professional.jpg"
                alt="Benedict Blessing"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Bio */}
          <div className="flex-1 fade-in" style={{ animationDelay: "0.1s" }}>
            <h1 className="text-3xl sm:text-4xl font-bold mb-1 tracking-tight">
              About <span className="text-gold">Me</span>
            </h1>
            <div className="w-10 h-0.5 bg-gold rounded mb-6" />

            <div className="space-y-4 text-dim leading-relaxed">
              <p>
                I am a technical co-founder at{" "}
                <span className="text-white font-medium">Xentrius Ltd</span> — a
                technology company building platforms in education, fintech / Web3,
                and public-sector infrastructure.
              </p>
              <p>
                I operate as a systems architect, backend and security engineer,
                protocol designer, and product technical lead. My work spans
                custodial wallet infrastructure, cryptographic key management,
                school management platforms, and national-level regulatory systems.
              </p>
              <p>
                I don&apos;t build demos. I build production systems that institutions
                depend on. Every protocol I design starts with one question:{" "}
                <span className="text-white italic">
                  &ldquo;What happens when someone tries to break this?&rdquo;
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {["Born Nov 14, 2004", "Security First", "Backend-Heavy", "Infrastructure > Apps"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-md bg-surface border border-border text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-5 py-20">
          <h2 className="text-2xl font-bold mb-1 tracking-tight">
            Core <span className="text-gold">Expertise</span>
          </h2>
          <p className="text-muted text-sm mb-10">What I actually build.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((item) => (
              <div
                key={item.title}
                className="bg-surface border border-border rounded-xl p-5 hover:border-gold/30 transition-colors"
              >
                <h3 className="text-sm font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workspace photo */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-5 py-20">
          <div className="relative rounded-2xl overflow-hidden border border-border aspect-video">
            <Image src="/coding.jpg" alt="At work" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="text-xs font-mono text-muted">// where the systems get built</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company */}
      <section className="border-t border-border">
        <div className="max-w-3xl mx-auto px-5 py-20 text-center">
          <Image
            src="/logo.png"
            alt="Xentrius"
            width={56}
            height={56}
            className="mx-auto mb-4 rounded-lg"
          />
          <h2 className="text-2xl font-bold mb-3 tracking-tight">
            <span className="text-gold">Xentrius</span> Ltd
          </h2>
          <p className="text-dim leading-relaxed">
            Technology company building scalable platforms for education, fintech, and
            digital infrastructure. We don&apos;t chase trends — we build systems that
            institutions depend on.
          </p>
        </div>
      </section>
    </div>
  );
}
