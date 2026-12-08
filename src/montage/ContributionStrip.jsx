import { useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

// Pseudo-random but deterministic weeks so the shape is stable
function seededWeeks(count = 52) {
  const weeks = [];
  let s = 42;
  for (let i = 0; i < count; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    // bias toward higher activity in the second half
    const bias = i > count * 0.6 ? 0.35 : 0;
    weeks.push(Math.min(1, r * 0.9 + bias));
  }
  return weeks;
}

export function ContributionStrip() {
  const weeks = useMemo(() => seededWeeks(52), []);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });

  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-4">
          Chapter 03 — Weeks shipped
        </div>
        <h2 className="font-serif italic text-3xl md:text-4xl text-neutral-900 dark:text-neutral-100 mb-10">
          A year of commits, as film.
        </h2>

        <div className="relative h-32 bg-black overflow-hidden">
          {/* top sprockets */}
          <div className="absolute inset-x-0 top-0 h-3 flex items-center justify-around">
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="inline-block h-1.5 w-2 rounded-sm bg-neutral-100 opacity-80"
              />
            ))}
          </div>
          {/* bottom sprockets */}
          <div className="absolute inset-x-0 bottom-0 h-3 flex items-center justify-around">
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="inline-block h-1.5 w-2 rounded-sm bg-neutral-100 opacity-80"
              />
            ))}
          </div>

          {/* stepped-edge weeks */}
          <div className="absolute inset-x-6 top-5 bottom-5 flex items-end gap-[3px]">
            {weeks.map((w, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: inView ? w : 0 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.015,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'bottom' }}
                className="flex-1"
              >
                <div
                  className="w-full"
                  style={{
                    height: '100%',
                    background: `rgba(167,139,250, ${0.25 + w * 0.65})`,
                    boxShadow:
                      w > 0.7 ? '0 0 10px rgba(167,139,250,0.4)' : 'none',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>52 weeks</span>
          <span className="flex items-center gap-2">
            less
            <span className="flex gap-0.5">
              {[0.2, 0.4, 0.6, 0.8, 1].map((o) => (
                <span
                  key={o}
                  className="h-2 w-2"
                  style={{ background: `rgba(167,139,250, ${o})` }}
                />
              ))}
            </span>
            more
          </span>
          <span>→ today</span>
        </div>
      </div>
    </section>
  );
}
