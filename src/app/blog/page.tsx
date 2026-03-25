type Post = {
  id: number;
  title: string;
  category: string;
  readingTime: string;
  excerpt: string;
  publishedAt: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: "The simple math behind a resilient buy‑and‑hold deal",
    category: "Foundations",
    readingTime: "7 min read",
    excerpt:
      "Most rental portfolios are built on a handful of repeatable patterns. Learn how cap rate, cash‑on‑cash, and reserves interact so you can quickly spot structures that survive real‑world volatility.",
    publishedAt: "January 2026",
  },
  {
    id: 2,
    title: "Neighborhood signals that matter more than glossy photos",
    category: "Risk",
    readingTime: "6 min read",
    excerpt:
      "Beautiful finishes can hide weak fundamentals. We walk through crime trends, school ratings, and local employment data that quietly predict whether your tenant base will feel stable.",
    publishedAt: "January 2026",
  },
  {
    id: 3,
    title: "A calm investor’s pre‑offer checklist",
    category: "Process",
    readingTime: "8 min read",
    excerpt:
      "Before you sign an offer, slow the deal down with a short checklist: from lining up reserves to stress‑testing vacancies, it’s a 20‑minute ritual that can save years of frustration.",
    publishedAt: "February 2026",
  },
  {
    id: 4,
    title: "When leverage helps—and when it quietly amplifies risk",
    category: "Financing",
    readingTime: "9 min read",
    excerpt:
      "Debt can turn an average property into a great investment—or a great property into a fragile one. We break down scenarios where leverage supports a long‑term plan and when it becomes speculation.",
    publishedAt: "February 2026",
  },
  {
    id: 5,
    title: "Reading HOA documents like a long‑term owner",
    category: "Condos & HOAs",
    readingTime: "5 min read",
    excerpt:
      "Behind every line item in HOA dues is either risk removed from your plate or a future special assessment waiting to surface. Learn which sections deserve a close read before you buy.",
    publishedAt: "March 2026",
  },
];

export default function BlogPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-soft">
          Articles & frameworks
        </p>
        <h1 className="text-2xl font-semibold text-silver-soft sm:text-3xl">
          Short, practical reads to pair with your quiz sessions.
        </h1>
        <p className="text-sm text-silver-muted">
          Use these pieces to deepen the ideas you encounter in the scenarios:
          fundamentals, risk, and process. None of this is hype—just calm,
          numbers‑first thinking about real estate.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col justify-between rounded-2xl border border-silver/25 bg-surface/80 p-5 transition-transform hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em]">
                <span className="text-silver-muted">{post.category}</span>
                <span className="text-silver-soft">{post.publishedAt}</span>
              </div>
              <h2 className="text-sm font-semibold text-silver-soft">
                {post.title}
              </h2>
              <p className="text-xs text-silver-muted">{post.excerpt}</p>
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] text-silver-muted">
              <span>{post.readingTime}</span>
              <span className="font-medium text-gold-soft">
                Read overview ↗
              </span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

