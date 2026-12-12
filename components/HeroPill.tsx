import type { ReactNode } from "react";

export default function HeroPill({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex max-w-full animate-fade-up items-center gap-2.5 rounded-full border border-divider bg-background py-1.5 pr-4 pl-1.5 text-[0.9375rem] font-bold text-heading shadow-sm md:text-base">
      {/* Trophy icon from Lucide (lucide.dev), ISC license. */}
      <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-tag-bg text-tag-text">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
      </span>
      <span className="text-balance">{children}</span>
    </p>
  );
}
