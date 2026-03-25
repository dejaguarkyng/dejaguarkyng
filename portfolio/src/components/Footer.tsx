import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>Gbogr Benedict Blessing &mdash; Xentrius Ltd</p>
        <div className="flex items-center gap-5">
          <Link href="https://x.com/bbgbogr" target="_blank" className="hover:text-gold transition-colors">
            Twitter
          </Link>
          <Link href="https://github.com/dejaguarkyng" target="_blank" className="hover:text-gold transition-colors">
            GitHub
          </Link>
          <Link href="mailto:deinvinciblekyng.1@gmail.com" className="hover:text-gold transition-colors">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
