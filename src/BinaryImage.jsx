import { useEffect, useRef, useState } from "react";

const ROWS = 20;
const COLS = 18;

const randomBits = () =>
  Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => (Math.random() > 0.5 ? "1" : "0")).join(
      "",
    ),
  );

export default function BinaryImage({ src, alt, caption = "~/avatar.jpg" }) {
  const [bits, setBits] = useState(randomBits);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const animationComplete = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
    img.onerror = () => {
      setFailed(true);
      setLoaded(true);
    };
  }, [src]);

  useEffect(() => {
    if (!loaded || reducedMotion || progress >= 1) return;
    const t = setInterval(() => setBits(randomBits()), 85);
    return () => clearInterval(t);
  }, [loaded, progress, reducedMotion]);

  useEffect(() => {
    if (!loaded) return;
    if (reducedMotion) {
      animationComplete.current = true;
      setProgress(1);
      return;
    }
    if (animationComplete.current) return;
    let raf;
    const start = performance.now();
    const dur = 1700;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else animationComplete.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loaded, reducedMotion]);

  const reveal = progress * 100;

  return (
    <figure
      className="mx-auto w-40 shrink-0 overflow-hidden rounded-sm border border-[#00FF41]/35 bg-[#050705] sm:mx-0 sm:w-44"
      style={{
        boxShadow:
          "0 0 26px rgba(0,255,65,0.12), inset 0 0 30px rgba(0,255,65,0.05)",
      }}
    >
      <div className="relative aspect-[4/5] w-full">
        {failed ? (
          <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-[#00FF41]/60">
            C.G.K.
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              clipPath: `inset(0 0 ${100 - reveal}% 0)`,
              filter: `blur(${(1 - progress) * 5}px) saturate(${0.5 + progress * 0.5})`,
              opacity: 0.4 + progress * 0.6,
            }}
          />
        )}
        <pre
          aria-hidden
          className="pointer-events-none absolute inset-0 m-0 select-none overflow-hidden p-1 text-[7px] leading-[1.15] tracking-[0.18em] text-[#00FF41]/85"
          style={{
            whiteSpace: "pre",
            maskImage: `linear-gradient(to bottom, transparent ${Math.max(0, reveal - 14)}%, #000 ${reveal}%)`,
            WebkitMaskImage: `linear-gradient(to bottom, transparent ${Math.max(0, reveal - 14)}%, #000 ${reveal}%)`,
            opacity: 1 - progress * 0.1,
          }}
        >
          {bits.join("\n")}
        </pre>
        <span className="pointer-events-none absolute left-1 top-1 h-2 w-2 border-l border-t border-[#00FF41]" />
        <span className="pointer-events-none absolute bottom-1 right-1 h-2 w-2 border-b border-r border-[#00FF41]" />
        {!loaded && (
          <span className="absolute bottom-1 left-1 bg-[#050505] px-1 text-[8px] text-[#6b7a6f]">
            decoding...
          </span>
        )}
      </div>
      <figcaption className="flex items-center justify-between border-t border-[#00FF41]/20 bg-[#080b08] px-1.5 py-0.5 text-[8px] text-[#6b7a6f]">
        <span className="truncate">{caption}</span>
        <span className="text-[#00FF41]">{Math.round(progress * 100)}%</span>
      </figcaption>
    </figure>
  );
}
