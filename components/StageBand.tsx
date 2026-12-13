// The darker full-width band behind a page's content, so cards look like they sit on a stage.
// Put it inside a page's hero section (which must not use `isolate`): it starts just below the hero,
// a little way into the content, and runs to the footer. <main> clips what runs past.
export default function StageBand({ start = "4rem" }: { start?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ top: `calc(100% + ${start})` }}
      className="pointer-events-none absolute left-1/2 -z-10 h-[300vh] w-screen -translate-x-1/2 border-t border-divider bg-stage"
    />
  );
}
