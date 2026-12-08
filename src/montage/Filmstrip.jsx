import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ProjectBurst } from './ProjectBurst';

export function Filmstrip({ projects }) {
  const scrollRef = useRef(null);
  const sectionHeight = `${100 + projects.length * 90}vh`;

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.0005,
  });

  // Base tile is small (28vw). Edge-to-edge gap of 22vw → centers are 50vw apart,
  // which gives each tile a comfortable screen-width of scroll to burst and fade.
  const TILE_VW = 28;
  const GAP_VW = 22;
  const centerStepVW = TILE_VW + GAP_VW; // 50vw between consecutive tile centers
  const startVW = 50 - TILE_VW / 2;
  const endVW = startVW - (projects.length - 1) * centerStepVW;
  const x = useTransform(smooth, [0, 1], [`${startVW}vw`, `${endVW}vw`]);

  return (
    <section
      ref={scrollRef}
      className="relative"
      style={{ height: sectionHeight }}
      aria-label="Project filmstrip"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="relative w-full h-[76vh]">
          {/* playhead */}
          <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-red-500/70 z-20">
            <div className="absolute top-2 left-1/2 -translate-x-1/2 h-2 w-2 bg-red-500 rounded-full" />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-2 w-2 bg-red-500 rounded-full" />
            <div className="absolute top-5 left-3 text-[9px] font-mono text-red-500/90 tracking-widest">
              PLAYHEAD
            </div>
          </div>

          {/* moving strip */}
          <motion.div
            style={{ x, gap: `${GAP_VW}vw` }}
            className="absolute inset-y-0 flex items-center"
          >
            {projects.map((p, i) => (
              <ProjectBurst
                key={p.title}
                project={p}
                index={i}
                total={projects.length}
                scrollProgress={smooth}
                baseWidthVW={TILE_VW}
              />
            ))}
          </motion.div>
        </div>

        <div className="mt-2 text-center text-[11px] font-mono text-neutral-500 tracking-[0.3em] uppercase">
          Chapter 02 — Selected Work
        </div>
      </div>
    </section>
  );
}
