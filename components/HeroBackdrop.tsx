export default function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[calc(100%+6rem)] w-screen -translate-x-1/2 overflow-hidden"
    >
      <div className="hero-dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_75%_at_50%_30%,black_30%,transparent_80%)]" />
    </div>
  );
}
