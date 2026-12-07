import { Link } from "@tanstack/react-router";
import { Section } from "@/components/site/rail";
import { FAQ, FEATURES, H1, INTRO, REPO_URL } from "@/lib/seo";

/**
 * Server-rendered "what is this store" band: the page's single H1, an answer-first intro and
 * the feature list. Rendered from static data so it is in the first HTML response.
 */
export function StoreIntro() {
  return (
    <Section className="!py-12 md:!py-16">
      <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
            About this store
          </p>
          <h1 className="mt-2 text-3xl md:text-4xl text-balance">{H1}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {INTRO}
          </p>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Built by{" "}
            <a href="https://abdullahmalik.work" className="underline underline-offset-4 hover:text-foreground">
              Abdullah Malik
            </a>{" "}
            at{" "}
            <a href="https://www.fluxwright.co" className="underline underline-offset-4 hover:text-foreground">
              Fluxwright
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="glass-sweep inline-flex min-h-11 items-center border border-foreground px-5 font-mono text-[11px] uppercase tracking-[0.22em]"
            >
              Browse the shop
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center border border-foreground px-5 font-mono text-[11px] uppercase tracking-[0.22em]"
            >
              Source code on GitHub
            </a>
            <a
              href="#store-faq"
              className="inline-flex min-h-11 items-center border border-border px-5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground"
            >
              Read the FAQ
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
            What the store does
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {FEATURES.map((f) => (
              <li key={f} className="py-3 text-sm leading-relaxed">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/** Visible FAQ that matches the FAQPage JSON-LD on the home page. Native <details> keeps answers in the HTML. */
export function StoreFaq() {
  return (
    <Section id="store-faq" className="scroll-mt-28">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">FAQ</p>
        <h2 className="mt-2 text-3xl md:text-4xl">Questions about this ecommerce website</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-normal">{q}</h3>
                <span className="font-mono text-lg leading-none transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
