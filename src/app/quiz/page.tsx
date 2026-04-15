"use client";

import { useState } from "react";

type ExampleHome = {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string;
  metrics: {
    rent: string;
    expenses: string;
    capRate: string;
    vacancy: string;
    neighborhoodScore: string;
  };
  factors: string[];
  isGoodInvestment: boolean;
  explanation: string;
};

const EXAMPLE_HOMES: ExampleHome[] = [
  {
    id: 1,
    title: "Sunlit duplex near the park",
    location: "Denver · Park Hill · Built 1948, renovated 2019",
    price: "$725,000",
    type: "2-unit · 3 bed / 2 bed",
    metrics: {
      rent: "$4,650 / month",
      expenses: "$2,050 / month (taxes, insurance, utilities, management)",
      capRate: "5.3% (stabilized)",
      vacancy: "4% long‑term assumption",
      neighborhoodScore: "8.4 / 10",
    },
    factors: [
      "Strong school district with limited rental inventory.",
      "Recent roof, windows, and mechanicals reduce near‑term capital expenses.",
      "Zoned for accessory dwelling unit, but not underwritten into returns.",
    ],
    isGoodInvestment: true,
    explanation:
      "At today’s price and rents, this duplex clears a reasonable cap rate with conservative vacancy and professional management. Major capital items have been handled recently, which reduces the risk of surprise expenses early in your hold period. Even with slower rent growth, the deal still behaves like a steady, cash‑flowing asset in a constrained neighborhood.",
  },
  {
    id: 2,
    title: "Downtown loft over busy bar",
    location: "Austin · Entertainment District · Built 2005",
    price: "$515,000",
    type: "1 bed loft",
    metrics: {
      rent: "$2,650 / month (current)",
      expenses: "$1,350 / month (taxes, HOA, insurance, utilities)",
      capRate: "3.0% (current), 4.2% with optimistic rent growth",
      vacancy: "8–10% expected given turnover and noise complaints",
      neighborhoodScore: "7.1 / 10 (amenities high, livability mixed)",
    },
    factors: [
      "HOA controls exterior and sets strict short‑term rental limits.",
      "Noise and bar traffic create higher tenant turnover and wear.",
      "Future supply risk from multiple planned luxury towers nearby.",
    ],
    isGoodInvestment: false,
    explanation:
      "The loft’s numbers are thin once you account for full expenses, realistic vacancy, and HOA control. Cash flow is modest and heavily dependent on aggressive rent growth in a submarket facing new luxury supply. Turnover risk, wear from nightlife, and the potential for special assessments all make this more speculative than a steady, long‑term hold.",
  },
  {
    id: 3,
    title: "Suburban ranch with aging roof and HVAC",
    location: "Cleveland · Parma · Built 1965, minimal updates since 2000",
    price: "$198,000",
    type: "3 bed / 1.5 bath SFH",
    metrics: {
      rent: "$1,450 / month (market)",
      expenses: "$780 / month (taxes, insurance, 8% management, reserves)",
      capRate: "7.8% (if capex deferred—risky)",
      vacancy: "6% assumption (stable but not trendy submarket)",
      neighborhoodScore: "6.2 / 10 (affordable, slow appreciation)",
    },
    factors: [
      "Inspector flagged roof (8 years life) and 20‑year‑old furnace.",
      "No major systems updated; tenant quality mixed historically.",
      "Street has steady owner‑occupants; not a war zone, not a hotspot.",
    ],
    isGoodInvestment: false,
    explanation:
      "On a napkin the cap rate looks attractive, but the property is carrying deferred capex that will eat years of cash flow if you price it in honestly. Many “cheap” houses are expensive once you replace roof, HVAC, and kitchen in sequence. Without a deep discount or value‑add plan, you’re buying a repair bill disguised as yield.",
  },
  {
    id: 4,
    title: "Brick fourplex near regional hospital",
    location: "Indianapolis · Near Methodist · Built 1988, maintained",
    price: "$589,000",
    type: "4 × 2 bed / 1 bath",
    metrics: {
      rent: "$4,200 / month (all units leased)",
      expenses: "$1,720 / month (taxes, insurance, maintenance, management)",
      capRate: "6.4% (actual T‑12)",
      vacancy: "3% (healthcare and shift workers nearby)",
      neighborhoodScore: "7.8 / 10",
    },
    factors: [
      "Separate meters; landlord pays water only.",
      "Recent exterior paint and parking lot sealcoat.",
      "Rent growth modest but demand from hospital staff is steady.",
    ],
    isGoodInvestment: true,
    explanation:
      "This is a bread‑and‑butter small multifamily play: diversified income across four doors, realistic expenses, and a demand driver (the hospital) that doesn’t disappear overnight. The cap rate is in a healthy range for the risk profile, and recent maintenance reduces near‑term surprises. It fits a long‑term hold if you keep reserves for the occasional turnover.",
  },
  {
    id: 5,
    title: "Lakefront cottage in seasonal market",
    location: "Michigan · Vacation corridor · Built 1992",
    price: "$425,000",
    type: "2 bed / 1 bath · STR‑eligible county",
    metrics: {
      rent: "$2,800 / month (pro forma STR peak season)",
      expenses: "$1,900 / month (cleaning, utilities, insurance, mgmt)",
      capRate: "N/A — highly seasonal",
      vacancy: "40–50% effective off‑season if modeled honestly",
      neighborhoodScore: "7.0 / 10 (tourism‑dependent)",
    },
    factors: [
      "County tightening short‑term rental rules next year.",
      "Winter bookings sparse; summer only carries the narrative.",
      "Competing new builds added 200+ beds within 15 miles.",
    ],
    isGoodInvestment: false,
    explanation:
      "The listing leans on peak‑season Airbnb math. Once you average low and shoulder months—and factor in regulatory risk—the economics look more like a lifestyle second home than a dependable investment. Unless you buy at a steep discount or have a long‑term LTR backup plan, you’re underwriting optimism, not occupancy.",
  },
  {
    id: 6,
    title: "Side‑by‑side duplex with long‑term tenants",
    location: "Kansas City · Brookside adj. · Built 2001",
    price: "$412,000",
    type: "2 × 2 bed / 2 bath",
    metrics: {
      rent: "$3,100 / month (both sides, below market ~8%)",
      expenses: "$1,180 / month",
      capRate: "5.0% current, 5.8% at market rent on renewal",
      vacancy: "2% (tenants 4+ years each)",
      neighborhoodScore: "8.1 / 10",
    },
    factors: [
      "Rent increases capped by goodwill until lease turns.",
      "HOA‑free; shared wall only maintenance item.",
      "Walkable to retail; low crime in pocket.",
    ],
    isGoodInvestment: true,
    explanation:
      "You’re buying stability and a built‑in rent‑growth path: tenants are sticky, expenses are predictable, and you’re slightly below market without being absurdly underpriced. Renewals or modest bumps can lift yield without a fight. For a patient investor, this is a classic “boring is beautiful” duplex.",
  },
  {
    id: 7,
    title: "Class A high‑rise with 3 months free rent",
    location: "Miami · Brickell · Studio · Built 2023",
    price: "$510,000",
    type: "Studio · investor resale from developer phase",
    metrics: {
      rent: "$2,400 / month (after concessions normalized)",
      expenses: "$1,650 / month (HOA, taxes, insurance)",
      capRate: "2.1% at ask (thin)",
      vacancy: "High turnover; building still lease‑up",
      neighborhoodScore: "9.0 / 10 (amenity‑rich)",
    },
    factors: [
      "HOA fees rising 12% next year per budget.",
      "Hundreds of identical units competing on price.",
      "Seller bought at pre‑construction; needs appreciation to win.",
    ],
    isGoodInvestment: false,
    explanation:
      "You’re paying a premium for new construction and location while the building is still competing for renters with free rent and gift cards. Cash flow is negligible unless rents jump sharply or the HOA stabilizes. This is primarily a bet on appreciation and timing—not a fundamentals‑first rental investment.",
  },
  {
    id: 8,
    title: "Fixer upper in improving corridor",
    location: "Philadelphia · Fishtown edge · Built 1920",
    price: "$285,000",
    type: "3 bed / 1 bath rowhouse",
    metrics: {
      rent: "$2,400 / month ARV rent (post‑reno)",
      expenses: "$950 / month post‑reno (modeled)",
      capRate: "~6.5% on all‑in basis if reno stays on budget",
      vacancy: "5% after stabilization",
      neighborhoodScore: "7.5 / 10 (gentrifying, some block variance)",
    },
    factors: [
      "$75k detailed contractor scope; 4‑month timeline.",
      "Comps support ARV; not a fantasy stretch.",
      "Block mix of renovated and tired homes—pick your comp set carefully.",
    ],
    isGoodInvestment: true,
    explanation:
      "This works as an investment if—and only if—you treat the renovation budget and timeline as sacred. The spread between purchase plus rehab and stabilized value leaves room for mistakes, but not for scope creep. For someone who can manage the project or partner with a reliable GC, it’s a defined value‑add with a clear exit to hold or refi.",
  },
  {
    id: 9,
    title: "Single family on busy arterial with easement",
    location: "Phoenix · Maryvale area · Built 2004",
    price: "$340,000",
    type: "4 bed / 2 bath",
    metrics: {
      rent: "$2,050 / month",
      expenses: "$1,100 / month",
      capRate: "4.5% (tight for Phoenix sunbelt risk)",
      vacancy: "10%+ realistic (noise, traffic, harder to lease)",
      neighborhoodScore: "5.9 / 10",
    },
    factors: [
      "Backs to 6‑lane road; bedroom faces traffic.",
      "Utility easement limits fence and future ADU.",
      "School ratings below metro median.",
    ],
    isGoodInvestment: false,
    explanation:
      "Location within a lot matters. Heavy road noise and an easement shrink your buyer and tenant pool, which shows up as longer vacancies and softer rent growth even when the zip code looks fine on a map. The cap rate doesn’t compensate for the friction you’ll feel on every turnover. Better deals exist without fighting physics and city easements.",
  },
  {
    id: 10,
    title: "Small mixed‑use: retail + apartment",
    location: "Portland · Alberta Arts · Built 1955, seismically retrofitted 2018",
    price: "$898,000",
    type: "Ground‑floor retail + 2 bed apartment",
    metrics: {
      rent: "$6,850 / month (NNN retail $3,800 + resi $3,050)",
      expenses: "$2,400 / month (owner pays roof/structure per lease)",
      capRate: "5.3% blended",
      vacancy: "Retail 5‑year lease; resi MTM with 60‑day notice",
      neighborhoodScore: "8.6 / 10",
    },
    factors: [
      "National coffee tenant; personal guarantee on first 2 years.",
      "Residential unit recently updated; separate entrances.",
      "Foot traffic strong; street has independent retail mix.",
    ],
    isGoodInvestment: true,
    explanation:
      "Blended retail and residential diversifies income: the NNN‑style retail anchor covers a chunk of fixed costs while the apartment provides upside if neighborhood rents climb. Seismic work is already done—major hidden capex often avoided. For an investor comfortable reading commercial leases, this is a solid, slightly more complex hold with real downside buffers versus pure residential.",
  },
];

function shuffleHomes(homes: ExampleHome[]): ExampleHome[] {
  const copy = [...homes];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizPage() {
  const [deck, setDeck] = useState(() => shuffleHomes([...EXAMPLE_HOMES]));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<"yes" | "no" | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [results, setResults] = useState<
    { id: number; choice: "yes" | "no"; correct: boolean }[]
  >([]);
  const [finished, setFinished] = useState(false);

  const current = deck[index];
  const total = deck.length;
  const progress = ((index + (finished ? 1 : 0)) / total) * 100;
  const answerCorrect =
    showExplanation &&
    selected !== null &&
    (selected === "yes") === current.isGoodInvestment;

  const handleChoice = (choice: "yes" | "no") => {
    if (showExplanation || finished) return;

    const isCorrect = (choice === "yes") === current.isGoodInvestment;
    setSelected(choice);
    setShowExplanation(true);
    setResults((prev) => [...prev, { id: current.id, choice, correct: isCorrect }]);
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index === total - 1) {
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
    setShowExplanation(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-2 text-center sm:text-left">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
          Interactive quiz
        </p>
        <h1 className="text-2xl font-semibold text-silver-soft sm:text-3xl">
          Walk through example homes, one decision at a time.
        </h1>
        <p className="text-sm text-silver-muted">
          You&apos;ll see a full snapshot of a property, decide if it&apos;s a
          good investment, then immediately reveal the reasoning a calm,
          numbers‑focused investor would use. Take your time—each example is a
          chance to sharpen your instincts.
        </p>
      </header>

      <section className="relative overflow-hidden rounded-3xl border border-silver/25 bg-surface/90 p-5 shadow-glow-gold sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-3 text-xs text-silver-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-28 overflow-hidden rounded-full bg-gold/20">
              <span
                className="block h-1.5 rounded-full bg-gold transition-all duration-500"
                style={{ width: `${Math.max(8, progress)}%` }}
              />
            </span>
            {finished ? (
              <span>Summary</span>
            ) : (
              <span>
                Example {index + 1} of {total}
              </span>
            )}
          </span>
          <span>Decision first, explanation next</span>
        </div>

        {finished ? (
          <div className="space-y-6 rounded-2xl border border-silver/25 bg-background/70 p-5 transition-all duration-300">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
                Results
              </p>
              <h2 className="text-lg font-semibold text-silver-soft">
                You answered {correctCount} out of {total} examples in line with
                our model.
              </h2>
              <p className="text-sm text-silver-muted">
                The goal isn&apos;t perfection—it&apos;s to slow your thinking
                down, notice patterns, and get more deliberate with each
                decision. Use the notes below to see where your instinct matched
                the fundamentals and where it was pulled by the story.
              </p>
            </div>

            <div className="space-y-3">
              {deck.map((home) => {
                const result = results.find((r) => r.id === home.id);
                const correct = result?.correct ?? false;
                return (
                  <div
                    key={home.id}
                    className="rounded-xl border border-silver/25 bg-background/60 p-4 text-xs text-silver-muted"
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-silver-soft">
                        {home.title}
                      </p>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] ${
                          correct
                            ? "border border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                            : "border border-rose-400/40 bg-rose-500/10 text-rose-200"
                        }`}
                      >
                        {result
                          ? correct
                            ? "Aligned"
                            : "Different call"
                          : "Not answered"}
                      </span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.25em] text-silver-muted">
                      Our view:{" "}
                      {home.isGoodInvestment ? "Good investment" : "Not a fit"}
                    </p>
                    <p className="mt-2">{home.explanation}</p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setDeck(shuffleHomes([...EXAMPLE_HOMES]));
                setIndex(0);
                setSelected(null);
                setShowExplanation(false);
                setCorrectCount(0);
                setResults([]);
                setFinished(false);
              }}
              className="inline-flex w-full items-center justify-center rounded-full border border-silver/40 px-4 py-2 text-xs font-medium text-silver-soft transition-colors hover:border-gold hover:text-gold-soft"
            >
              Start over and try again
            </button>
          </div>
        ) : (
          <div
            key={current.id}
            className="grid gap-6 opacity-100 transition-all duration-300 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
          >
            <div className="space-y-4 rounded-2xl border border-silver/25 bg-background/70 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-silver-soft">
                    {current.title}
                  </p>
                  <p className="text-xs text-silver-muted">
                    {current.location}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-silver-muted">
                    {current.type}
                  </p>
                </div>
                <p className="text-base font-semibold text-gold-soft">
                  {current.price}
                </p>
              </div>

              <dl className="grid gap-3 text-xs text-silver-muted sm:grid-cols-2">
                <div>
                  <dt className="text-silver-soft">Estimated rent</dt>
                  <dd>{current.metrics.rent}</dd>
                </div>
                <div>
                  <dt className="text-silver-soft">Estimated expenses</dt>
                  <dd>{current.metrics.expenses}</dd>
                </div>
                <div>
                  <dt className="text-silver-soft">Cap rate</dt>
                  <dd>{current.metrics.capRate}</dd>
                </div>
                <div>
                  <dt className="text-silver-soft">Vacancy assumption</dt>
                  <dd>{current.metrics.vacancy}</dd>
                </div>
                <div>
                  <dt className="text-silver-soft">Neighborhood score</dt>
                  <dd>{current.metrics.neighborhoodScore}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl border border-silver/25 bg-background/70 p-4">
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-soft">
                  Your call
                </p>
                <p className="text-sm font-semibold text-silver-soft">
                  Is this a good investment?
                </p>
                <p className="text-xs text-silver-muted">
                  Choose the answer that feels right to you. We&apos;ll show you
                  how a disciplined investor might see it, including what could
                  go wrong.
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => handleChoice("yes")}
                    className={`inline-flex flex-1 items-center justify-center rounded-full px-4 py-2 text-xs font-medium outline-none transition-all focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      selected === "yes"
                        ? "bg-gold text-black shadow-glow-gold"
                        : "bg-gold-soft text-black hover:bg-gold"
                    } ${showExplanation ? "cursor-default opacity-80" : ""}`}
                  >
                    Yes — this looks strong
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoice("no")}
                    className={`inline-flex flex-1 items-center justify-center rounded-full border px-4 py-2 text-xs font-medium outline-none transition-all focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                      selected === "no"
                        ? "border-silver-soft/70 bg-surface/90 text-silver-soft"
                        : "border-silver/40 text-silver-muted hover:border-gold hover:text-gold-soft"
                    } ${showExplanation ? "cursor-default opacity-80" : ""}`}
                  >
                    No — something feels off
                  </button>
                </div>
              </div>

              <div
                className={`space-y-2 rounded-2xl p-4 transition-[box-shadow,border-color,background-color] duration-300 ${
                  showExplanation
                    ? answerCorrect
                      ? "border border-emerald-400/45 bg-emerald-500/[0.06] shadow-[0_0_28px_rgba(52,211,153,0.22)]"
                      : "border border-rose-500/45 bg-rose-500/[0.06] shadow-[0_0_28px_rgba(244,63,94,0.2)]"
                    : "border border-dashed border-silver/25 bg-background/40"
                }`}
              >
                {showExplanation ? (
                  <>
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-soft">
                      Our view
                    </p>
                    <p className="text-xs text-silver-muted">
                      We consider this{" "}
                      <span className="font-semibold text-silver-soft">
                        {current.isGoodInvestment
                          ? "a solid investment when underwritten conservatively."
                          : "too fragile to qualify as a good long‑term hold."}
                      </span>{" "}
                      Here&apos;s why:
                    </p>
                    <p className="mt-2 text-xs text-silver-muted">
                      {current.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-silver/40 px-4 py-2 text-xs font-medium text-silver-soft transition-colors hover:border-gold hover:text-gold-soft"
                    >
                      {index === total - 1 ? "View summary" : "Next example"}
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-silver-muted">
                      After you choose
                    </p>
                    <p className="text-xs text-silver-muted">
                      We&apos;ll explain exactly why we see this as a good or
                      bad investment, highlight the quiet risks, and point out
                      what would have to change for our answer to flip.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {!finished && (
          <div className="mt-6 rounded-2xl border border-silver/25 bg-background/40 p-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-gold-soft">
              Context you&apos;ll see
            </p>
            <ul className="space-y-1 text-xs text-silver-muted">
              {current.factors.map((factor) => (
                <li key={factor}>• {factor}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

