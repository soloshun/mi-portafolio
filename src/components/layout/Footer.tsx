import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <h2 className="label mb-4">Say hello</h2>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-baseline gap-2 text-lg text-text transition-colors hover:text-accent md:text-xl"
            >
              <span className="underline decoration-border-strong underline-offset-[6px] transition-colors group-hover:decoration-accent">
                {site.email}
              </span>
              <span
                aria-hidden
                className="text-accent transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Hard problems, research collaborations, or a system that keeps
              failing in ways nobody can explain.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="label mb-4">Site</h2>
            <ul className="space-y-2.5">
              {site.footerNav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-muted transition-colors hover:text-text"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label mb-4">Elsewhere</h2>
            <ul className="space-y-2.5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-text"
                  >
                    {s.label}
                    <span className="font-mono text-[11px] text-faint transition-transform duration-300 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-text"
                >
                  CV
                  <span className="font-mono text-[11px] text-faint">PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* The sign-off stands on the edge line; its descenders cross it. */}
      <p className="footer-statement" aria-label="At the edge of what is possible.">
        <span aria-hidden>
          At the edge of what is <span className="footer-possible">possible.</span>
        </span>
      </p>
      <div className="footer-edge" aria-hidden />

      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="font-mono text-[11px] text-faint">
          © {new Date().getFullYear()} Solomon Eshun · observations ongoing,
          conclusions provisional
        </p>
        <p className="font-mono text-[11px] text-faint">
          P(possible) &gt; 0 <span className="mx-2 text-border-strong">·</span>
          <span className="text-muted">solo·shun</span>
        </p>
      </div>
    </footer>
  );
}
