import Image from "next/image";
import Link from "next/link";

const contacts = [
  {
    label: "Twitter / X",
    value: "@bbgbogr",
    href: "https://x.com/bbgbogr",
    iconPath: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    fill: true,
  },
  {
    label: "GitHub",
    value: "dejaguarkyng",
    href: "https://github.com/dejaguarkyng",
    iconPath: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
    fill: true,
  },
  {
    label: "Email",
    value: "deinvinciblekyng.1@gmail.com",
    href: "mailto:deinvinciblekyng.1@gmail.com",
    iconPath: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    fill: false,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-14">
      <div className="max-w-3xl mx-auto px-5 py-20">
        {/* Header */}
        <div className="text-center mb-14 fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold mb-1 tracking-tight">
            Get In <span className="text-gold">Touch</span>
          </h1>
          <p className="text-muted text-sm">
            Building something that needs serious backend infrastructure?
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-10">
          {/* Photo */}
          <div className="flex-shrink-0 fade-in">
            <div className="relative w-48 h-56 rounded-2xl overflow-hidden border border-border">
              <Image src="/portrait.jpg" alt="Benedict" fill className="object-cover" />
            </div>
          </div>

          {/* Links */}
          <div className="flex-1 w-full space-y-3">
            {contacts.map((c, i) => (
              <Link
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                className="group flex items-center gap-4 bg-surface border border-border rounded-xl p-4 hover:border-gold/30 transition-colors fade-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-gold"
                    fill={c.fill ? "currentColor" : "none"}
                    stroke={c.fill ? "none" : "currentColor"}
                    viewBox="0 0 24 24"
                    strokeWidth={c.fill ? undefined : 1.5}
                  >
                    <path
                      strokeLinecap={c.fill ? undefined : "round"}
                      strokeLinejoin={c.fill ? undefined : "round"}
                      d={c.iconPath}
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted">{c.label}</p>
                  <p className="text-sm font-medium text-white group-hover:text-gold transition-colors truncate">
                    {c.value}
                  </p>
                </div>
                <svg
                  className="w-4 h-4 text-muted group-hover:text-gold transition-colors flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>

        {/* Motto */}
        <div className="mt-20 text-center">
          <Image
            src="/logo.png"
            alt="Crest"
            width={72}
            height={72}
            className="mx-auto mb-4 rounded-xl opacity-70"
          />
          <p className="text-sm font-bold text-gold font-mono mb-1">
            By God. By Blood. By Fire.
          </p>
          <p className="text-xs text-muted">
            The jaguar doesn&apos;t explain itself to the jungle.
          </p>
        </div>
      </div>
    </div>
  );
}
