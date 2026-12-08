import { motion, useTransform } from 'framer-motion';
import { FiExternalLink, FiGithub, FiStar } from 'react-icons/fi';

function languageSwatchColor(tech = []) {
  const t = tech.join(' ').toLowerCase();
  if (t.includes('typescript')) return '#3178c6';
  if (t.includes('javascript')) return '#f7df1e';
  if (t.includes('python')) return '#3572A5';
  if (t.includes('go')) return '#00ADD8';
  return '#8b5cf6';
}

export function ProjectBurst({ project, index, total, scrollProgress, baseWidthVW = 28 }) {
  // Each tile crosses the playhead at scroll progress = i / (N-1).
  const peak = total > 1 ? index / (total - 1) : 0.5;
  const windowSize = 1 / total + 0.05;

  const burst = useTransform(
    scrollProgress,
    [peak - windowSize, peak - windowSize * 0.5, peak, peak + windowSize * 0.5, peak + windowSize],
    [0, 0.2, 1, 0.2, 0],
    { clamp: true },
  );

  // Tile scales from base (small thumbnail) to ~2.2x (big dramatic frame)
  const scale = useTransform(burst, [0, 1], [1, 2.2]);
  const opacity = useTransform(burst, [0, 0.3, 1], [0.55, 0.75, 1]);
  const y = useTransform(burst, [0, 1], [0, -6]);
  const brightness = useTransform(burst, [0, 1], [0.7, 1]);

  const images = project.images || [];
  const swatch = languageSwatchColor(project.tech);

  return (
    <motion.div
      style={{ scale, opacity, y, width: `${baseWidthVW}vw` }}
      className="relative shrink-0 origin-center"
    >
      <motion.div
        style={{ filter: useTransform(brightness, (b) => `brightness(${b})`) }}
        className="relative w-full aspect-[16/9] bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 shadow-2xl overflow-hidden"
      >
        {images[0] && (
          <img
            src={images[0]}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        )}

        {/* label strip (fades out when bursting since metadata card takes over) */}
        <motion.div
          style={{ opacity: useTransform(burst, [0, 0.4], [1, 0]) }}
          className="absolute inset-x-0 bottom-0 bg-black/70 backdrop-blur-sm px-2 py-1"
        >
          <div className="font-mono text-[6px] text-neutral-100 uppercase tracking-wider truncate">
            {project.title.split('—')[0]?.trim() || project.title}
          </div>
        </motion.div>
      </motion.div>

      <BurstOverlays
        project={project}
        images={images}
        swatch={swatch}
        burst={burst}
        baseWidthVW={baseWidthVW}
      />

      {/* frame counter — sits in the margin above each tile */}
      <div className="absolute -top-5 left-0 text-[9px] font-mono text-neutral-500">
        0{index + 1} / 0{total}
      </div>
    </motion.div>
  );
}

function BurstOverlays({ project, images, swatch, burst }) {
  // Floating collage thumbnails — travel out from the tile as burst grows
  const img1Opacity = useTransform(burst, [0.5, 1], [0, 0.95]);
  const img2Opacity = useTransform(burst, [0.6, 1], [0, 0.9]);
  const img3Opacity = useTransform(burst, [0.7, 1], [0, 0.85]);
  const img1X = useTransform(burst, [0, 1], [0, -280]);
  const img1Y = useTransform(burst, [0, 1], [0, -180]);
  const img2X = useTransform(burst, [0, 1], [0, 300]);
  const img2Y = useTransform(burst, [0, 1], [0, -140]);
  const img3X = useTransform(burst, [0, 1], [0, 260]);
  const img3Y = useTransform(burst, [0, 1], [0, 140]);

  const cardsOpacity = useTransform(burst, [0.65, 1], [0, 1]);
  const cardsY = useTransform(burst, [0, 1], [20, 0]);

  const liveUrl = project.links?.live;
  const sourceUrl = project.links?.source;
  const techChips = (project.tech || []).slice(0, 4);

  return (
    <>
      {images[1] && (
        <motion.img
          src={images[1]}
          alt=""
          style={{ opacity: img1Opacity, x: img1X, y: img1Y, rotate: -5 }}
          className="pointer-events-none absolute left-1/2 top-1/2 w-36 h-24 object-cover border-2 border-white shadow-xl z-10"
        />
      )}
      {images[2] && (
        <motion.img
          src={images[2]}
          alt=""
          style={{ opacity: img2Opacity, x: img2X, y: img2Y, rotate: 6 }}
          className="pointer-events-none absolute left-1/2 top-1/2 w-40 h-24 object-cover border-2 border-white shadow-xl z-10"
        />
      )}
      {images[3] && (
        <motion.img
          src={images[3]}
          alt=""
          style={{ opacity: img3Opacity, x: img3X, y: img3Y, rotate: -3 }}
          className="pointer-events-none absolute left-1/2 top-1/2 w-36 h-24 object-cover border-2 border-white shadow-xl z-10"
        />
      )}

      {/* metadata card — rises from below the tile at burst peak */}
      <motion.div
        style={{ opacity: cardsOpacity, y: cardsY }}
        className="absolute left-1/2 top-full mt-4 -translate-x-1/2 flex items-start gap-3 pointer-events-auto z-20 w-[80vw] max-w-[1100px] justify-center"
      >
        <div className="bg-white/95 dark:bg-neutral-100/95 text-neutral-900 px-4 py-2.5 shadow-lg flex-1 max-w-[520px]">
          <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
            Project
          </div>
          <div className="font-serif italic text-xl leading-tight">{project.title}</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {techChips.map((t) => (
              <span
                key={t}
                className="text-[9px] font-mono bg-neutral-200 text-neutral-800 px-1.5 py-[1px] rounded-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1.5 items-start">
          <div className="bg-white/95 dark:bg-neutral-100/95 text-neutral-900 px-2.5 py-1.5 shadow-lg flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: swatch }} />
            <span className="text-[10px] font-mono">{project.tech?.[0] || 'Code'}</span>
          </div>
          <div className="bg-white/95 dark:bg-neutral-100/95 text-neutral-900 px-2.5 py-1.5 shadow-lg flex items-center gap-1.5">
            <FiStar className="w-3 h-3" />
            <span className="text-[10px] font-mono">open-source</span>
          </div>
          <div className="flex gap-1">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-900 text-white px-2.5 py-1.5 text-[10px] font-mono flex items-center gap-1 hover:bg-neutral-700"
              >
                <FiExternalLink className="w-3 h-3" /> live
              </a>
            )}
            {sourceUrl && (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-900 text-white px-2.5 py-1.5 text-[10px] font-mono flex items-center gap-1 hover:bg-neutral-700"
              >
                <FiGithub className="w-3 h-3" /> repo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
