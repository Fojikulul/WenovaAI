import type { ReactNode } from "react";

export default function HeroPill({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex max-w-full animate-fade-up items-center gap-2.5 rounded-full border border-divider bg-background px-4 py-1.5 text-[0.9375rem] text-muted shadow-sm md:text-base">
      <span aria-hidden="true" className="relative flex size-2.5 shrink-0">
        <span className="absolute inset-0 animate-ping rounded-full bg-secondary opacity-60" />
        <span className="relative size-2.5 rounded-full bg-secondary" />
      </span>
      <span className="text-balance">{children}</span>
    </p>
  );
}
