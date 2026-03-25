export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
          Our story
        </p>
        <h1 className="text-2xl font-semibold text-silver-soft sm:text-3xl">
          Property Growth Guide is built for people who care more about
          the numbers than the granite.
        </h1>
        <p className="text-sm text-silver-muted">
          We started this project after watching smart, capable people buy
          beautiful properties that quietly underperformed for years. The
          pattern was always the same: great photos, weak fundamentals, and no
          one slowing the conversation down long enough to ask the right
          questions.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-silver/25 bg-surface/80 p-5">
          <h2 className="text-sm font-semibold text-silver-soft">
            Our mission
          </h2>
          <p className="text-sm text-silver-muted">
            To make disciplined real estate thinking feel approachable. We want
            you to see past the marketing language, understand how a property is
            likely to behave over a full cycle, and feel confident walking away
            when the numbers don&apos;t support the story.
          </p>
        </div>
        <div className="space-y-3 rounded-2xl border border-silver/25 bg-surface/80 p-5">
          <h2 className="text-sm font-semibold text-silver-soft">
            What this isn&apos;t
          </h2>
          <p className="text-sm text-silver-muted">
            We&apos;re not here to sell you a course, a coaching program, or a
            promise of overnight scale. This is an educational sandbox where you
            can practice decisions, get feedback, and build the habit of
            thinking like a long‑term owner.
          </p>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-silver/25 bg-surface/80 p-5">
        <h2 className="text-sm font-semibold text-silver-soft">
          Principles we design around
        </h2>
        <ul className="space-y-3 text-sm text-silver-muted">
          <li>
            <span className="font-medium text-silver-soft">
              Fundamentals first.
            </span>{" "}
            We focus on cash flow, downside protection, and realistic
            assumptions before we talk about upside.
          </li>
          <li>
            <span className="font-medium text-silver-soft">
              Clarity over complexity.
            </span>{" "}
            Jargon and complicated spreadsheets can hide bad deals. We aim for
            simple, inspectable logic.
          </li>
          <li>
            <span className="font-medium text-silver-soft">
              Long‑term mindset.
            </span>{" "}
            Good investments survive vacancies, repairs, and rate cycles.
            Everything we teach is filtered through that lens.
          </li>
        </ul>
      </section>
    </div>
  );
}

