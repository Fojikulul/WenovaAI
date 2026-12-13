"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { CheckIcon } from "./icons";

const LINE_1 = "Write better English";
const LINE_2 = "one fix at a time";
const MISSING = 17;
const TYPO_LENGTH = LINE_1.length - 1;
const WORD_START = 13;
const SKIP_AFTER = 1400;

type Frame = {
  started: boolean;
  typed1: number;
  typed2: number;
  caret: { line: 1 | 2; at: number } | null;
  highlight: boolean;
  fixed: boolean;
  check: "hidden" | "pop" | "shown";
  blink: boolean;
  caretOut: boolean;
};

const START: Frame = {
  started: false,
  typed1: 0,
  typed2: 0,
  caret: { line: 1, at: 0 },
  highlight: false,
  fixed: false,
  check: "hidden",
  blink: false,
  caretOut: false,
};

const FINISHED: Frame = {
  ...START,
  started: true,
  typed1: TYPO_LENGTH,
  typed2: LINE_2.length,
  caret: null,
  fixed: true,
  check: "shown",
};

function timeline(): [number, Partial<Frame>][] {
  const steps: [number, Partial<Frame>][] = [[0, { started: true }]];
  for (let i = 1; i <= TYPO_LENGTH; i++) {
    steps.push([150 + (i - 1) * 42, { typed1: i, caret: { line: 1, at: i } }]);
  }
  steps.push(
    [1050, { highlight: true }],
    [1250, { caret: { line: 1, at: MISSING + 1 } }],
    [1350, { caret: { line: 1, at: MISSING } }],
    [1450, { fixed: true, highlight: false }],
    [1600, { check: "pop", caret: { line: 2, at: 0 } }],
  );
  for (let i = 1; i <= LINE_2.length; i++) {
    steps.push([1750 + (i - 1) * 41, { typed2: i, caret: { line: 2, at: i } }]);
  }
  steps.push(
    [2450, { blink: true }],
    [3050, { caretOut: true }],
    [3300, { caret: null }],
  );
  return steps;
}

export default function HeroHeadline() {
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState(START);

  useEffect(() => {
    if (reduce) return;
    const firstPaint = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0;
    const late = performance.now() - firstPaint > SKIP_AFTER;
    const steps: [number, Partial<Frame>][] = late ? [[0, FINISHED]] : timeline();
    const timers = steps.map(([time, change]) =>
      setTimeout(() => setFrame((current) => ({ ...current, ...change })), time),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  const waiting = `hero-wait opacity-0 motion-reduce:opacity-100 ${frame.started ? "" : "hero-fallback"}`;

  const caretAt = (line: 1 | 2, at: number) =>
    frame.caret?.line === line && frame.caret.at === at ? (
      <Caret key="caret" line={line} started={frame.started} blink={frame.blink} out={frame.caretOut} />
    ) : null;

  const letter1 = (k: number) => {
    if (k === MISSING) {
      const hidden = frame.started
        ? "hidden"
        : "hero-wait-i hero-fallback-i text-[0px] motion-reduce:text-[1em]";
      return (
        <span key={k} className={frame.fixed ? undefined : hidden}>
          {LINE_1[k]}
        </span>
      );
    }
    const typoIndex = k < MISSING ? k : k - 1;
    return [
      caretAt(1, typoIndex),
      <span key={k} className={typoIndex < frame.typed1 ? undefined : waiting}>
        {LINE_1[k]}
      </span>,
    ];
  };

  const range = (from: number, to: number, render: (k: number) => ReactNode) =>
    Array.from({ length: to - from }, (_, i) => render(from + i));

  return (
    <div className="relative mx-auto w-fit max-w-full">
      <h1
        id="hero-title"
        className="mt-5 text-[2rem] min-[400px]:text-[2.25rem] leading-[1.05] font-extrabold tracking-[-0.035em] text-balance md:text-5xl lg:text-[3.5rem] lg:[@media(max-height:820px)]:text-[2.75rem]"
      >
        {/* One string: Chrome drops a lone space between two text parts here. */}
        <span className="sr-only">{`${LINE_1} ${LINE_2}`}</span>
        <span aria-hidden="true" className="grid">
          <span className="invisible [grid-area:1/1]">
            <span className="whitespace-nowrap">
              {LINE_1}
              <FixedCheck state="shown" waiting="" />
            </span>
            <span className="block pb-1">{LINE_2}</span>
          </span>
          <span className="[grid-area:1/1]">
          {range(0, WORD_START, letter1)}
          <span className="whitespace-nowrap">
            <span
              className={`rounded-[0.12em] underline decoration-wavy decoration-2 underline-offset-[0.14em] transition-colors duration-150 [text-decoration-skip-ink:none] md:decoration-[3px] ${
                frame.highlight
                  ? "bg-mistake-line/20 text-heading decoration-mistake-line [[data-theme=dark]_&]:bg-mistake-bg"
                  : "decoration-transparent"
              }`}
            >
              {range(WORD_START, LINE_1.length, letter1)}
            </span>
            {caretAt(1, TYPO_LENGTH)}
            <FixedCheck state={frame.check} waiting={waiting} />
          </span>
          <span className="block pb-1 text-secondary">
            {range(0, LINE_2.length, (k) => [
              caretAt(2, k),
              <span key={k} className={k < frame.typed2 ? undefined : waiting}>
                {LINE_2[k]}
              </span>,
            ])}
            {caretAt(2, LINE_2.length)}
          </span>
          </span>
        </span>
      </h1>

      {/* The subtitle sits right under the headline, sized as its partner. */}
      <p className="mx-auto mt-3 max-w-[36rem] animate-fade-up text-[1.0625rem] leading-relaxed text-balance text-text [animation-delay:120ms] md:text-xl">
        Paste your essay, fix mistakes with <span className="whitespace-nowrap">teacher-style</span> notes,
        and practice the rules.
      </p>

      {/* The original tagline: a live green dot, then the question students ask. */}
      <p className="mx-auto mt-5 w-fit max-w-full animate-fade-up [animation-delay:200ms] md:text-lg">
        <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-[1.25rem] border border-divider bg-background px-4 py-1.5 font-semibold text-heading shadow-sm sm:flex-nowrap sm:rounded-full sm:whitespace-nowrap">
          <span aria-hidden="true" className="relative flex size-2.5 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2.5 rounded-full bg-secondary" />
          </span>
          <span className="text-left">A writing coach for everyone who asks</span>
          <span className="rounded-md border border-divider bg-surface px-2 font-mono text-[0.9375rem] text-heading md:text-base">
            is my English correct?
          </span>
        </span>
      </p>

      {/* Without JavaScript nothing would type, so show the finished text. */}
      <noscript>
        <style>
          {".hero-wait{opacity:1!important}.hero-wait-i{font-size:1em!important}.hero-caret-wait{display:none!important}"}
        </style>
      </noscript>
    </div>
  );
}

function Caret({ line, started, blink, out }: { line: 1 | 2; started: boolean; blink: boolean; out: boolean }) {
  const bar = "absolute top-[0.08em] bottom-[0.02em] -left-[0.035em] w-[0.07em] rounded-full bg-current";
  return (
    <span className={`relative ${line === 2 ? "text-secondary" : ""}`}>
      {started ? (
        <motion.span
          className={bar}
          initial={false}
          animate={{ opacity: out ? 0 : blink ? [1, 0, 1, 0, 1] : 1 }}
          transition={out ? { duration: 0.2 } : blink ? { duration: 0.6, ease: "linear" } : { duration: 0 }}
        />
      ) : (
        <span className={`${bar} hero-caret-wait motion-reduce:hidden`} />
      )}
    </span>
  );
}

function FixedCheck({ state, waiting }: { state: Frame["check"]; waiting: string }) {
  const look =
    "relative ml-[0.14em] inline-block size-[0.66em] rounded-full bg-correct-bg align-[0.02em] text-correct-text [&>svg]:absolute [&>svg]:inset-0 [&>svg]:m-auto [&>svg]:size-[70%]";
  if (state === "pop") {
    return (
      <motion.span
        className={look}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <CheckIcon />
      </motion.span>
    );
  }
  return (
    <span className={state === "shown" ? look : `${look} ${waiting}`}>
      <CheckIcon />
    </span>
  );
}
