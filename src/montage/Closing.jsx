import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

export function Closing({ profile }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-25%' });

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-neutral-500 mb-6">
          Epilogue
        </div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{
            opacity: inView ? 1 : 0,
            letterSpacing: inView ? '0.02em' : '0.6em',
          }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-2xl md:text-4xl leading-snug text-neutral-800 dark:text-neutral-200"
        >
          I build frontends that make hard problems feel ordinary — real-time
          collaboration, offline-first sync, AI interfaces, and the quiet craft
          that holds them together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 12 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-14 flex items-center justify-center gap-6 text-sm font-mono"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition"
          >
            <FiMail className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            {profile.email}
          </a>
          <span className="text-neutral-400">·</span>
          <a
            href={profile.links?.github}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition"
          >
            <FiGithub className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            GitHub
          </a>
          <span className="text-neutral-400">·</span>
          <a
            href={profile.links?.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-2 text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition"
          >
            <FiLinkedin className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 0.6 : 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 text-[10px] font-mono text-neutral-500 tracking-[0.3em] uppercase"
        >
          Fin. — Reel 01 of ∞
        </motion.div>
      </div>
    </section>
  );
}
