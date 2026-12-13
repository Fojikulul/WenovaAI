import { getLessons } from "@/app/lessons/lesson";
import HeroHeadline from "@/components/HeroHeadline";
import HeroPill from "@/components/HeroPill";
import MistakeStickers from "@/components/MistakeStickers";
import EssayChecker from "./EssayChecker";

export default function CheckerScreen() {
  const lessons = Object.fromEntries(
    getLessons().map((lesson) => [lesson.id, { title: lesson.title, example: lesson.example }]),
  );

  return (
    <div className="group/screen mx-auto flex w-full max-w-[1240px] flex-col px-4 pb-4 md:px-6 lg:h-[calc(100dvh-var(--header-height)-var(--footer-height))] lg:min-h-[40rem] lg:has-[[data-status=results]]:h-auto">
      <section
        aria-labelledby="hero-title"
        className="relative isolate shrink-0 pt-5 pb-6 text-center md:pt-8 md:pb-8 [@media(max-height:820px)]:py-4"
      >
        <HeroPill>
          Congressional App Challenge winner
          <span className="font-normal whitespace-nowrap text-muted"> · 2027</span>
        </HeroPill>
        <HeroHeadline />
        <MistakeStickers />
      </section>

      {/* "relative" keeps this above the hero's glow. */}
      <div className="relative animate-fade-up [animation-delay:240ms] lg:min-h-0 lg:flex-1 lg:group-has-[[data-status=results]]/screen:h-[calc(100dvh-var(--header-height)-1.5rem)] lg:group-has-[[data-status=results]]/screen:flex-none">
        {/* A darker band across the page behind the card's lower half, so the card sits on a stage. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[42%] -bottom-4 left-1/2 -z-10 w-screen -translate-x-1/2 border-t border-divider bg-stage"
        />
        {/* Two sheets peeking out above the card, like a stack of paper. */}
        <div aria-hidden="true" className="absolute inset-x-6 -top-2 h-6 rounded-t-2xl border border-b-0 border-divider bg-background/60" />
        <div aria-hidden="true" className="absolute inset-x-3 -top-1 h-6 rounded-t-2xl border border-b-0 border-divider bg-background/80" />
        <div className="relative h-full">
          <EssayChecker lessons={lessons} />
        </div>
      </div>
    </div>
  );
}
