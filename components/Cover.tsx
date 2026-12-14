"use client";
// Pack cover: photos wipe in one by one then drift slowly (after 21st.dev "Animated Grid"),
// name fades up, promo pill springs in with a recurring shine (after "Spark Badge"). Built on motion, like Tilt.
import { motion, useReducedMotion } from "motion/react";

type Shot = { src: string | null; color: string };
const ease = [0.22, 1, 0.36, 1] as const;

export function Cover({ shots, name, sub, meta, off }: { shots: Shot[]; name: string; sub: string; meta: string; off: string }) {
  const still = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: still ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <div className="relative aspect-[4/5] overflow-clip rounded-[20px] md:aspect-auto md:min-h-[480px] md:rounded-[26px]">
      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-0.5 bg-cocoa">
        {shots.map((s, i) => (
          <motion.div
            key={i}
            className={`overflow-clip ${shots.length === 3 && i === 0 ? "row-span-2" : ""}`}
            style={{ backgroundColor: s.color }}
            initial={still ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1, delay: i * 0.14, ease }}
          >
            <div className="h-full w-full motion-safe:animate-[drift_14s_ease-in-out_infinite_alternate]" style={{ animationDelay: `${i * -3.5}s` }}>
              {s.src && (
                <motion.img
                  src={s.src}
                  alt=""
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className="h-full w-full object-cover"
                  initial={still ? false : { scale: 1.3 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, delay: i * 0.14, ease }}
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-0 bg-cocoa/45" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-cream">
        <motion.p className="font-serif text-xl italic md:text-2xl" {...fadeUp(0.5)}>
          {sub}
        </motion.p>
        <motion.h1 className="font-serif text-[clamp(56px,9vw,104px)] leading-[0.9] tracking-[-0.03em]" {...fadeUp(0.6)}>
          {name}
        </motion.h1>
        <motion.p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] md:text-xs" {...fadeUp(0.75)}>
          {meta}
        </motion.p>
      </div>

      <motion.span
        className="absolute right-3 top-3 flex items-center gap-2 overflow-clip rounded-full bg-cherry py-2 pl-3 pr-4 text-cream shadow-[0_8px_24px_rgba(0,0,0,0.3)] md:right-5 md:top-5"
        initial={still ? false : { opacity: 0, scale: 0.4, rotate: -16 }}
        animate={{ opacity: 1, scale: 1, rotate: -4 }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1 }}
      >
        <span aria-hidden className="relative size-2">
          <span className="absolute inset-0 rounded-full bg-cream motion-safe:animate-ping" />
          <span className="absolute inset-0 rounded-full bg-cream" />
        </span>
        <span className="font-serif text-xl italic leading-none md:text-2xl">{off}</span>
        {!still && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: "-150%" }}
            animate={{ x: "300%" }}
            transition={{ duration: 1.1, delay: 1.8, repeat: Infinity, repeatDelay: 2.8, ease: "easeInOut" }}
          />
        )}
      </motion.span>
    </div>
  );
}
