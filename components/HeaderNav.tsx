"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Check my essay", isCurrent: (path: string) => path === "/" || path === "/check" },
  { href: "/lessons", label: "Lessons", isCurrent: (path: string) => path.startsWith("/lessons") },
  { href: "/progress", label: "My progress", isCurrent: (path: string) => path.startsWith("/progress") },
];

export default function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-1 lg:gap-2">
        {LINKS.map((link) => {
          const current = link.isCurrent(pathname);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`relative flex min-h-11 items-center rounded-lg px-3 font-bold whitespace-nowrap transition-colors hover:bg-surface ${
                  current ? "text-heading" : "text-muted hover:text-heading"
                }`}
              >
                {link.label}
                {current && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-secondary"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="border-t border-divider md:hidden">
      <ul className="flex items-stretch justify-center gap-1 overflow-x-auto px-2">
        {LINKS.map((link) => {
          const current = link.isCurrent(pathname);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`relative flex min-h-11 items-center px-3 font-bold whitespace-nowrap transition-colors ${
                  current ? "text-heading" : "text-muted hover:text-heading"
                }`}
              >
                {link.label}
                {current && (
                  <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-secondary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
