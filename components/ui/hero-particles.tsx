import type { CSSProperties } from "react";

/**
 * Small, faint particles drifting slowly up and down behind a dark hero (CSS only, still for
 * reduced motion). Positions come from fixed steps, not Math.random, so the server and the
 * browser draw them in the same places.
 *
 * - seed: shifts the scatter so each page gets its own pattern
 * - quiet: where the heading sits; particles there are dimmed so they never compete with the text
 *
 * Put it inside the hero section (which needs `relative isolate overflow-hidden`), after the glows.
 */
export function HeroParticles({
  seed = 0,
  count = 34,
  quiet = "left",
}: {
  seed?: number;
  count?: number;
  quiet?: "left" | "right" | "center" | "none";
}) {
  const fract = (n: number) => n - Math.floor(n);

  const particles = Array.from({ length: count }, (_, i) => {
    const x =
      Math.round(fract(0.12 + seed * 0.137 + i * 0.6180339887) * 1000) / 10;
    const y =
      Math.round(fract(0.31 + seed * 0.291 + i * 0.4142135624) * 1000) / 10;
    const big = (i + seed) % 7 === 0;
    const behindText =
      quiet === "left"
        ? x < 50 && y > 25 && y < 70
        : quiet === "right"
          ? x > 50 && y > 25 && y < 70
          : quiet === "center"
          ? x > 22 && x < 78 && y > 12 && y < 62
          : false;
    return {
      x,
      y,
      size: big ? 3.5 : 1.5 + (i % 3) * 0.5,
      opacity: behindText ? 0.18 : big ? 0.8 : 0.35 + (i % 4) * 0.1,
      duration: 7 + (i % 5) * 1.5,
      delay: (i % 6) * 1.3,
      big,
    };
  });

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {particles.map((p, i) => (
        <span
          key={i}
          className="animate-particle absolute rounded-full bg-sky-200"
          style={
            {
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              boxShadow: p.big
                ? "0 0 10px 1px color-mix(in srgb, var(--c-highlight) 70%, transparent)"
                : undefined,
              "--duration": `${p.duration}s`,
              "--delay": `-${p.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
