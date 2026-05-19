import Image from "next/image";
import Link from "next/link";
import { socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="section-shell flex flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="#home" className="flex items-center gap-3" aria-label="Go to home">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-panel">
            <Image src="/assets/claw-logo.png" alt="" width={42} height={42} className="scale-150 object-cover" />
          </span>
          <span>
            <span className="block text-sm font-bold text-text">Built with precision.</span>
            <span className="block text-xs text-muted">Designed with instinct.</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-muted transition hover:border-green hover:text-green focus:outline-none focus:ring-2 focus:ring-green/70"
              >
                <Icon size={17} />
              </Link>
            );
          })}
        </div>
        <p className="text-xs text-muted">© 2026 JG. All rights reserved.</p>
      </div>
    </footer>
  );
}
