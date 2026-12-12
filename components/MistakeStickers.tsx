const FIXES = [
  { wrong: "I goed", right: "I went" },
  { wrong: "a apple", right: "an apple" },
  { wrong: "She go", right: "She goes" },
  { wrong: "in Monday", right: "on Monday" },
];

// A small row of example fixes under the headline. Phones show two so the writing box stays close.
export default function MistakeStickers() {
  return (
    <ul
      aria-label="Example fixes"
      className="mx-auto mt-4 flex max-w-2xl animate-fade-up flex-wrap justify-center gap-2 [animation-delay:200ms] [@media(max-height:820px)]:lg:mt-3"
    >
      {FIXES.map((fix, i) => (
        <li
          key={fix.wrong}
          className={`items-center gap-2 rounded-full border border-divider bg-background px-3 py-1 text-[0.9375rem] shadow-sm ${
            i >= 2 ? "hidden sm:inline-flex" : "inline-flex"
          }`}
        >
          <s className="text-muted decoration-mistake-line decoration-2">{fix.wrong}</s>
          <span aria-hidden="true" className="text-muted">→</span>
          <span className="sr-only">becomes</span>
          <span className="font-bold text-correct-text">{fix.right}</span>
        </li>
      ))}
    </ul>
  );
}
