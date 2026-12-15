import { TrophyIcon } from "./HeroPill";

const REPEATS = 8;

// A full-width strip under the header where the award slides past like a conveyor belt.
// Screen readers get it once; the moving copies are hidden from them. It pauses on hover
// and stands still for people who turn off motion.
export default function AwardTicker() {
  const item = (key: number) => (
    <span key={key} className="flex shrink-0 items-center gap-3 pr-10 whitespace-nowrap">
      <span className="flex size-7 items-center justify-center rounded-lg bg-tag-bg text-tag-text">
        <TrophyIcon />
      </span>
      <span className="font-bold text-heading">Congressional App Challenge winner</span>
      <span className="text-muted">2027</span>
      <span aria-hidden="true" className="ml-7 size-1.5 rounded-full bg-secondary" />
    </span>
  );

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-b border-divider bg-background/70 py-2 text-[0.9375rem] md:text-base">
      <p className="sr-only">Congressional App Challenge winner, 2027</p>
      <div
        aria-hidden="true"
        className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        {/* Two identical halves: sliding by exactly one half loops without a jump. */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {Array.from({ length: REPEATS * 2 }, (_, i) => item(i))}
        </div>
      </div>
    </div>
  );
}
