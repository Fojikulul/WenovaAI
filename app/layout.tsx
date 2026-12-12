import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import AccountButton from "@/components/AccountButton";
import CookieNotice from "@/components/CookieNotice";
import HeaderNav, { MobileNav } from "@/components/HeaderNav";
import MotionProvider from "@/components/MotionProvider";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
});

// adjustFontFallback is off: next/font has no size data for this font.
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin", "latin-ext"],
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Wenova",
  description: "A friendly writing coach for students learning English.",
  // Google Search Console verification. Public by design, not a secret.
  verification: { google: "OOxVxNw_k-211RKB1gFALeVcObIDJi_J7LHxDnLVMXA" },
};

// Runs before the page is drawn, so dark mode never flashes white.
const THEME_SCRIPT = `try{var t=localStorage.getItem("wenova-theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script changes <html> before React loads.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${atkinson.variable} h-full antialiased`}
    >
      <head>
        {/* suppressHydrationWarning: some antivirus programs add their own <script> here. */}
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* suppressHydrationWarning: extensions like Grammarly add attributes to <body>. */}
      <body suppressHydrationWarning className="flex min-h-full flex-col">
        <MotionProvider>
        <header className="sticky top-0 z-20 border-b border-divider bg-canvas/90 backdrop-blur">
          <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[1fr_auto] items-center gap-2 px-4 py-2 md:grid-cols-[1fr_auto_1fr] md:px-6 lg:h-16">
            <Link
              href="/"
              className="flex min-h-11 shrink-0 items-center gap-3 justify-self-start rounded-lg font-heading text-[1.4rem] font-bold tracking-tight text-heading sm:text-2xl"
            >
              {/* Flat "W" mark. The app icons in app/ stay as they are. */}
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center rounded-xl border border-divider bg-background text-lg font-extrabold text-secondary shadow-sm"
              >
                W
              </span>
              <span>
                Wenova <span className="text-secondary">AI</span>
              </span>
            </Link>
            <HeaderNav />
            {/* AccountButton reads the login cookie, so it waits in <Suspense>. */}
            <div className="flex items-center gap-2 justify-self-end">
              <Suspense fallback={null}>
                <AccountButton />
              </Suspense>
              <ThemeToggle />
            </div>
          </div>
          {/* Phones: the three pages sit on their own row instead of a menu button. */}
          <MobileNav />
        </header>
        {/* overflow-x-clip: the hero's full-width backdrop can never make
            the page scroll sideways. */}
        <main className="flex-1 overflow-x-clip">{children}</main>
        {/* Exactly --footer-height tall from 1024px up (see globals.css). */}
        <footer className="border-t border-divider text-base text-muted">
          <div className="mx-auto flex min-h-11 w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-6 px-4 md:px-6 lg:h-11">
            <p>Wenova AI</p>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5">
                <li>
                  <Link
                    href="/about"
                    className="inline-flex min-h-11 items-center underline underline-offset-[3px] transition-colors hover:text-heading"
                  >
                    About us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="inline-flex min-h-11 items-center underline underline-offset-[3px] transition-colors hover:text-heading"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cookies"
                    className="inline-flex min-h-11 items-center underline underline-offset-[3px] transition-colors hover:text-heading"
                  >
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="inline-flex min-h-11 items-center underline underline-offset-[3px] transition-colors hover:text-heading"
                  >
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </footer>
        <CookieNotice />
        </MotionProvider>
      </body>
    </html>
  );
}
