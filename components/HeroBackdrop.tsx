export default function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[calc(100%+6rem)] w-screen -translate-x-1/2 overflow-hidden"
    >
      {/* One soft green glow behind the headline. */}
      <div className="absolute -top-48 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-secondary/12 blur-3xl md:size-[40rem]" />
      <div className="hero-dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_75%_at_50%_30%,black_30%,transparent_80%)]" />
    </div>
  );
}
