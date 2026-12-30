export default function PageHeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[#071A33]" aria-hidden="true">
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#2F6199]/55 blur-[120px] motion-safe:animate-aurora" />
      <div className="absolute -bottom-40 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#72A6D9]/20 blur-[120px] motion-safe:animate-aurora [animation-direction:alternate-reverse]" />
      <div
        className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_at_25%_20%,#000,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(114,166,217,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(114,166,217,.35) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
    </div>
  );
}
