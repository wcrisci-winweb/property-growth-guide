export default function Home() {
  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-surface via-background to-black px-6 py-12 shadow-glow-gold sm:px-10 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-16">
        <div className="relative z-10 max-w-xl space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
            Real estate, taught like an investment class
          </p>
          <h1 className="text-3xl font-semibold leading-tight text-silver-soft sm:text-4xl lg:text-5xl">
            Learn to spot{" "}
            <span className="text-gold-soft">truly great</span> real estate
            deals.
          </h1>
          <p className="text-sm leading-relaxed text-silver-muted sm:text-base">
            Property Growth Guide turns messy listings into clean,
            numbers-first scenarios. Practice on realistic example homes so you
            can separate glossy brochures from investments that actually
            compound.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/quiz"
              className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-medium text-black shadow-glow-gold transition-transform hover:-translate-y-0.5 hover:bg-gold-soft"
            >
              Start the investment quiz
            </a>
            <a
              href="/blog"
              className="inline-flex items-center justify-center rounded-full border border-silver/40 px-7 py-3 text-sm font-medium text-silver-soft transition-colors hover:border-gold hover:text-gold-soft"
            >
              Browse articles
            </a>
          </div>
          <p className="text-xs uppercase tracking-[0.25em] text-silver-muted">
            Built for aspiring investors, agents & analysts
          </p>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-[-10%] hidden w-1/2 opacity-70 lg:block">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(212,175,55,0.35),_transparent_55%)]" />
        </div>
      </section>

      <section className="grid gap-10 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
            How it works
          </p>
          <h2 className="text-xl font-semibold text-silver-soft">
            Learn by walking through real-style deals.
          </h2>
          <p className="text-sm text-silver-muted">
            Each example home is built from realistic numbers, locations, and
            risk profiles. You choose whether it&apos;s a good investment—then
            see the reasoning a disciplined analyst would use.
          </p>
        </div>
        <div className="space-y-3 rounded-2xl border border-silver/25 bg-surface/80 p-5">
          <h3 className="text-sm font-semibold text-silver-soft">
            Analyze real numbers
          </h3>
          <p className="text-sm text-silver-muted">
            Price-to-rent, expenses, reserves, and vacancy are surfaced in
            plain language so you can focus on the drivers of return instead of
            the marketing copy.
          </p>
        </div>
        <div className="space-y-3 rounded-2xl border border-silver/25 bg-surface/80 p-5">
          <h3 className="text-sm font-semibold text-silver-soft">
            Understand neighborhoods & risk
          </h3>
          <p className="text-sm text-silver-muted">
            School ratings, crime trends, and local economics help you see why
            two similar homes on paper can have very different long‑term
            outcomes.
          </p>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-4 rounded-2xl border border-silver/25 bg-surface/80 p-6">
          <div className="flex items-center justify-between gap-3 text-xs text-silver-muted">
            <span className="uppercase tracking-[0.25em] text-gold-soft">
              Quiz preview
            </span>
            <span>Example home · Decision first</span>
          </div>
          <div className="space-y-3 rounded-xl border border-silver/30 bg-background/60 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-silver-soft">
                  Two‑unit brick in Lakeview
                </p>
                <p className="text-xs text-silver-muted">
                  Chicago · Lakeview · Built 1930, renovated 2018
                </p>
              </div>
              <p className="text-sm font-semibold text-gold-soft">$685,000</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-xs text-silver-muted">
              <div>
                <dt className="text-silver-soft">Est. rent</dt>
                <dd>$4,450 / month</dd>
              </div>
              <div>
                <dt className="text-silver-soft">Est. expenses</dt>
                <dd>$1,950 / month</dd>
              </div>
              <div>
                <dt className="text-silver-soft">Cap rate (year 1)</dt>
                <dd>5.8%</dd>
              </div>
              <div>
                <dt className="text-silver-soft">Neighborhood score</dt>
                <dd>8.7 / 10</dd>
              </div>
            </dl>
            <div className="pt-3">
              <p className="mb-3 text-sm font-medium text-silver-soft">
                Is this a good investment?
              </p>
              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  disabled
                  className="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-full bg-gold/40 px-4 py-2 text-xs font-medium text-black/80 opacity-70"
                >
                  Yes — looks strong
                </button>
                <button
                  disabled
                  className="inline-flex flex-1 cursor-not-allowed items-center justify-center rounded-full border border-silver/40 px-4 py-2 text-xs font-medium text-silver-muted opacity-60"
                >
                  No — too much risk
                </button>
              </div>
              <p className="mt-3 text-[11px] text-silver-muted">
                In the full quiz, your choice unlocks a clear explanation,
                including cash flow, reserves, and what could break the thesis.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-silver-soft">
              Built for thoughtful investors
            </h2>
            <p className="text-sm text-silver-muted">
              Whether you&apos;re analyzing your first rental or your tenth,
              the goal is the same: build the instinct to slow down, run the
              numbers, and ask &quot;what if this goes wrong?&quot;
            </p>
          </div>
          <div className="space-y-4 rounded-2xl border border-silver/25 bg-surface/60 p-5">
            <h3 className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
              What you&apos;ll practice
            </h3>
            <ul className="space-y-2 text-sm text-silver-muted">
              <li>Reading between listing lines to find real cash flow.</li>
              <li>Identifying red flags that don&apos;t show up in photos.</li>
              <li>Balancing upside with realistic downside scenarios.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-silver-soft">
              Learn more between scenarios
            </h2>
            <a
              href="/blog"
              className="text-xs font-medium uppercase tracking-[0.25em] text-gold-soft"
            >
              View all articles
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <article className="rounded-2xl border border-silver/25 bg-surface/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-silver-muted">
                Foundations
              </p>
              <h3 className="mt-2 text-sm font-semibold text-silver-soft">
                The 5 numbers every buy‑and‑hold investor should memorize.
              </h3>
              <p className="mt-2 text-xs text-silver-muted">
                From cap rate to reserves, understand the simple inputs that
                drive most outcomes.
              </p>
            </article>
            <article className="rounded-2xl border border-silver/25 bg-surface/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-silver-muted">
                Risk
              </p>
              <h3 className="mt-2 text-sm font-semibold text-silver-soft">
                Neighborhood signals that matter more than the photos.
              </h3>
              <p className="mt-2 text-xs text-silver-muted">
                Learn which data points quietly predict stable rent and demand.
              </p>
            </article>
            <article className="rounded-2xl border border-silver/25 bg-surface/70 p-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-silver-muted">
                Process
              </p>
              <h3 className="mt-2 text-sm font-semibold text-silver-soft">
                A pre‑offer checklist for disciplined investors.
              </h3>
              <p className="mt-2 text-xs text-silver-muted">
                Slow your thinking before you sign. Use a repeatable framework
                every time.
              </p>
            </article>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-silver/25 bg-surface/80 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-silver-soft">
              Questions we hear often
            </h2>
            <a
              href="/faq"
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold-soft"
            >
              View full FAQ
            </a>
          </div>
          <ul className="space-y-3 text-sm text-silver-muted">
            <li>How do I know if the price I&apos;m seeing is already &quot;too good&quot;?</li>
            <li>What&apos;s a simple way to stress‑test a rental before I buy?</li>
            <li>Which costs do new investors most often underestimate?</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
