'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/lib/profile';

export function ProjectBlock({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-16"
    >
      <div className="flex items-baseline justify-between mb-2 text-[13px] font-mono text-stone-600 dark:text-zinc-400">
        <span>No. {String(index + 1).padStart(2, '0')} — Open Source</span>
        <span>{project.date}</span>
      </div>
      <h3 className="font-display font-bold tracking-tight text-3xl text-stone-900 dark:text-zinc-100 mb-2">{project.title}</h3>
      <p className="font-sans text-[18px] leading-relaxed text-stone-800 dark:text-zinc-200 mb-4">
        {project.description}
      </p>
      {project.subdescription && (
        <p className="font-sans text-[18px] leading-relaxed text-stone-800 dark:text-zinc-200 mb-5">
          {project.subdescription}
        </p>
      )}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      {project.highlights && (
        <div className="border-l-2 border-stone-900 dark:border-zinc-300 pl-5 py-1 text-sm text-stone-700 dark:text-zinc-300 font-mono mb-5 bg-stone-900/[0.02] dark:bg-white/[0.02]">
          {project.highlights}
        </div>
      )}
      <div className="flex gap-5 text-sm font-mono flex-wrap">
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noreferrer" className="link accent">
            → {project.links.live.replace(/^https?:\/\//, '')}
          </a>
        )}
        {project.links.source && (
          <a
            href={project.links.source}
            target="_blank"
            rel="noreferrer"
            className="link text-stone-600 dark:text-zinc-400"
          >
            github
          </a>
        )}
        {project.links.caseStudy && (
          <a href={project.links.caseStudy} className="link text-stone-600 dark:text-zinc-400">
            read the case study
          </a>
        )}
      </div>
    </motion.article>
  );
}
