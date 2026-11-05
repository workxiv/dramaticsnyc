import type { ReactNode } from "react";
import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import { LEGAL_LINKS } from "@/lib/content";

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

type Props = {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  /** Shown as "Last updated". Keep in sync with the copy. */
  updated: string;
  sections: LegalSection[];
  currentHref: "/privacy" | "/terms";
};

/**
 * Shared layout for the Privacy Policy and Terms pages: a short intro, an
 * "On this page" index, then numbered sections with anchor ids so individual
 * clauses can be linked to (e.g. /privacy#sms).
 */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  currentHref,
}: Props) {
  return (
    <>
      <Nav />
      <main className="bg-paper pt-28 sm:pt-36">
        <div className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 sm:pb-28">
          <p className="eyebrow text-center text-coral">{eyebrow}</p>
          <h1 className="heading-fluid mt-5 text-center font-display font-medium text-balance">
            {title}
          </h1>
          <div className="mx-auto mt-5 max-w-2xl text-center text-ink-soft sm:text-lg">
            {intro}
          </div>
          <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
            Last updated {updated}
          </p>

          <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="card-soft border border-ink/8 bg-cream p-5 sm:p-6 lg:sticky lg:top-28">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-mute">
                  On this page
                </p>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="inline-block py-0.5 text-ink-soft hover:text-ink"
                      >
                        <span className="mr-2 tabular-nums text-ink-mute">{i + 1}.</span>
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 border-t border-ink/10 pt-4 text-sm">
                  {LEGAL_LINKS.filter((l) => l.href !== currentHref).map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="link-underline inline-block py-1 font-semibold text-ink"
                    >
                      Read our {l.label} →
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            <article className="lg:col-span-8">
              <div className="card-soft border border-ink/8 bg-cream p-5 sm:p-8 lg:p-10">
                <div className="divide-y divide-ink/10">
                  {sections.map((s, i) => (
                    <section
                      key={s.id}
                      id={s.id}
                      className="scroll-mt-28 py-7 first:pt-0 last:pb-0 sm:py-9"
                    >
                      <h2 className="font-display text-xl font-semibold sm:text-2xl">
                        <span className="mr-2 text-coral">{i + 1}.</span>
                        {s.heading}
                      </h2>
                      <div className="legal-body mt-4 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
                        {s.body}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
