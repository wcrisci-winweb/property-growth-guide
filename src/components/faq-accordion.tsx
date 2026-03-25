type FAQItem = {
  question: string;
  answer: string;
};

type FAQAccordionProps = {
  items: FAQItem[];
};

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div className="divide-y divide-silver/25 rounded-2xl border border-silver/25 bg-surface/80">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="group"
          {...(index === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm text-silver-soft">
            <span>{item.question}</span>
            <span className="text-xs text-silver-muted group-open:hidden">
              +
            </span>
            <span className="hidden text-xs text-silver-muted group-open:inline">
              –
            </span>
          </summary>
          <div className="px-5 pb-4 text-sm text-silver-muted">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

