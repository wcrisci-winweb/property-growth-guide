import { FAQAccordion } from "@/components/faq-accordion";

const faqItems = [
  {
    question: "Is this site giving me financial advice?",
    answer:
      "No. Property Growth Guide is an educational tool. We walk through realistic scenarios so you can practice thinking like a disciplined investor, but we don’t know your situation and can’t tell you what to buy. Always consider professional advice before making real decisions.",
  },
  {
    question: "How realistic are the numbers in the example homes?",
    answer:
      "Each scenario is inspired by real‑world deals and market data, but lightly anonymized and simplified. The goal is to be realistic enough that your instincts translate to real deals, while focused enough that you aren’t buried in noise.",
  },
  {
    question: "What should I pay attention to first when I evaluate a property?",
    answer:
      "Start with how the property behaves as a cash‑flowing asset: income, expenses, reserves, and realistic vacancy. Only after that should you layer in appreciation assumptions, tax benefits, or aggressive rent growth.",
  },
  {
    question: "Do I need a finance background to use this?",
    answer:
      "Not at all. We intentionally avoid heavy jargon and complex models. If you understand the idea of money coming in, money going out, and having a safety buffer, you’re ready. The rest you’ll pick up through repetition.",
  },
  {
    question: "Can I use this with a partner or investing group?",
    answer:
      "Yes. Many people find value in walking through scenarios together and comparing answers before revealing the explanations. It’s a low‑stakes way to surface different risk tolerances and decision styles.",
  },
  {
    question: "Will you add more advanced content over time?",
    answer:
      "That’s the plan. We’ll start with clear, foundational scenarios and then add more nuance: different financing structures, renovation projects, and portfolio‑level questions like concentration and liquidity.",
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
          Frequently asked questions
        </p>
        <h1 className="text-2xl font-semibold text-silver-soft sm:text-3xl">
          A few things people like to clarify before they start.
        </h1>
        <p className="text-sm text-silver-muted">
          These answers are meant to set expectations and give you a sense of
          how to get the most value from the scenarios. If you&apos;re wondering
          whether this is right for you, start here.
        </p>
      </header>

      <FAQAccordion items={faqItems} />
    </div>
  );
}

