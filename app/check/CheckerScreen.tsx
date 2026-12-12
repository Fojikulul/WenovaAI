import { getLessons } from "@/app/lessons/lesson";
import HeroBackdrop from "@/components/HeroBackdrop";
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
        <HeroBackdrop />

        <HeroPill>
          <span className="hidden sm:inline">A writing coach for everyone who asks </span>
          <span className="sm:hidden">For everyone who asks </span>
          <span className="font-bold text-heading">“is my English correct?”</span>
        </HeroPill>
        <HeroHeadline />
        <MistakeStickers />
      </section>

      {/* "relative" keeps this above the hero's glow. */}
      <div className="relative animate-fade-up [animation-delay:240ms] lg:min-h-0 lg:flex-1 lg:group-has-[[data-status=results]]/screen:h-[calc(100dvh-var(--header-height)-1.5rem)] lg:group-has-[[data-status=results]]/screen:flex-none">
        {/* Two sheets peeking out above the card, like a stack of paper. */}
        <div aria-hidden="true" className="absolute inset-x-6 -top-2 h-6 rounded-t-2xl border border-b-0 border-divider bg-background/60" />
        <div aria-hidden="true" className="absolute inset-x-3 -top-1 h-6 rounded-t-2xl border border-b-0 border-divider bg-background/80" />
        <div className="relative h-full">
          <EssayChecker lessons={lessons} />
        </div>
      </div>

      <p className="mt-3 shrink-0 text-center text-sm text-muted">
        <span className="font-bold text-heading">Congressional App Challenge winner</span> · Made by students, for
        English learners
      </p>
    </div>
  );
}
