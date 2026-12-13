// The Wenova "W": a flat folded-paper letter, dark on the left and green on the right
// (mistake to fix). Colors come from the --logo-* tokens in globals.css, so it follows the theme.
const FACES: [points: string, color: string][] = [
  ["2,6 20,6 44,78", "var(--logo-ink-1)"],
  ["2,6 44,78 27,78", "var(--logo-ink-2)"],
  ["27,78 42,22 58,22", "var(--logo-ink-3)"],
  ["27,78 44,78 58,22", "var(--logo-ink-2)"],
  ["42,22 58,22 56,78", "var(--logo-green-3)"],
  ["58,22 73,78 56,78", "var(--logo-green-2)"],
  ["56,78 73,78 98,6", "var(--logo-green-2)"],
  ["56,78 98,6 80,6", "var(--logo-green-1)"],
];

export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 -8 100 92" aria-hidden="true" focusable="false" className={className}>
      {FACES.map(([points, color]) => (
        <polygon key={points} points={points} fill={color} stroke={color} strokeWidth={0.6} strokeLinejoin="round" />
      ))}
    </svg>
  );
}
