import type { Metadata } from "next";
import { getLessonCards, getLessonGroups } from "./lesson";
import LessonsBrowser from "./LessonsBrowser";
import StageBand from "@/components/StageBand";

export const metadata: Metadata = {
  title: "Lessons - Wenova",
};

export default function LessonsPage() {
  const cards = getLessonCards();
  const groups = getLessonGroups().map((group) => ({
    id: group.id,
    title: group.title,
    count: group.lessons.length,
  }));

  return (
    <div className="mx-auto w-full max-w-[1240px] px-4 pb-12 md:px-6">
      <section aria-labelledby="lessons-title" className="relative py-8 md:py-10">
        <StageBand start="5rem" />
        <h1
          id="lessons-title"
          className="max-w-3xl animate-fade-up text-[2.25rem] leading-[1.05] font-extrabold tracking-[-0.035em] md:text-[3.25rem]"
        >
          Grammar lessons, from the first rule{" "}
          <span className="text-secondary">
            to the final quiz
          </span>
        </h1>
        <p className="mt-4 max-w-2xl animate-fade-up text-lg leading-relaxed text-balance text-text [animation-delay:100ms] md:text-xl">
          Search {cards.length} short lessons. Each one has the rule, an example, a common mistake,
          and a quick quiz.
        </p>
      </section>

      <div className="animate-fade-up [animation-delay:180ms]">
        <LessonsBrowser cards={cards} groups={groups} />
      </div>
    </div>
  );
}
