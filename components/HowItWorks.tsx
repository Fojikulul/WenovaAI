const STEPS = ["Paste your essay", "See every fix explained", "Practice the rule"];

// Three steps under the headline that show what Wenova does, start to finish.
export default function HowItWorks() {
  return (
    <ol
      aria-label="How Wenova works"
      className="mx-auto mt-5 flex max-w-3xl animate-fade-up flex-wrap items-center justify-center gap-x-1.5 gap-y-2 [animation-delay:200ms] [@media(max-height:820px)]:lg:mt-3"
    >
      {STEPS.map((step, i) => (
        <li key={step} className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-divider bg-background py-1 pr-3.5 pl-1 text-[0.9375rem] font-semibold text-heading shadow-sm">
            <span
              aria-hidden="true"
              className="flex size-6 items-center justify-center rounded-md bg-secondary text-sm font-bold text-on-secondary"
            >
              {i + 1}
            </span>
            {step}
          </span>
          {i < STEPS.length - 1 && (
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="hidden shrink-0 text-muted sm:block"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
