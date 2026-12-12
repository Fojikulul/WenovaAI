"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "wenova-cookie-notice";
const CHANGED = "wenova-cookie-notice-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

function seenNotice() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "ok";
  } catch {
    // Storage blocked: don't keep showing a notice that can't be dismissed.
    return true;
  }
}

export default function CookieNotice() {
  const seen = useSyncExternalStore(subscribe, seenNotice, () => true);

  function dismiss() {
    try {
      localStorage.setItem(STORAGE_KEY, "ok");
    } catch {
      // Storage blocked: it hides for this page view only.
    }
    window.dispatchEvent(new Event(CHANGED));
  }

  return (
    <AnimatePresence>
      {!seen && (
        <motion.section
          aria-label="Cookies"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 28, delay: 0.6 }}
          // A slim bar, so it doesn't cover the writing box.
          className="fixed inset-x-2 bottom-2 z-30 mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-divider bg-background py-1.5 pr-1.5 pl-4 text-[0.9375rem] shadow-lg"
        >
          <p className="min-w-0 flex-1 leading-snug">
            Only sign-in cookies. No ads, no tracking.{" "}
            <Link href="/cookies" className="font-bold whitespace-nowrap text-secondary underline underline-offset-[3px] hover:text-secondary-hover">
              Learn more
            </Link>
          </p>
          <motion.button
            type="button"
            onClick={dismiss}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-primary px-5 font-bold text-on-primary transition-colors hover:bg-primary-hover"
          >
            OK
          </motion.button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
