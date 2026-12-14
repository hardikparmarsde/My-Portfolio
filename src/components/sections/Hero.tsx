'use client';

import { motion } from 'framer-motion';
import { profile } from '@/lib/profile';

export function Hero() {
  return (
    <section className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-[13px] font-mono accent uppercase tracking-[0.25em] mb-5"
      >
        · The portfolio of
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-display font-bold text-[64px] sm:text-[88px] leading-[0.95] tracking-tight text-stone-900 dark:text-zinc-100"
      >
        Hardik
        <br />
        <span>Parmar.</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="divider my-10 w-24 origin-left"
      />

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="font-sans text-[22px] leading-[1.45] text-stone-800 dark:text-zinc-200 max-w-xl"
      >
        A frontend engineer shipping <span className="accent font-semibold">collaborative tools</span> and{' '}
        <span className="accent font-semibold">AI interfaces</span>. Three years at Rapidise building a globally-deployed
        enterprise SaaS platform — live camera and IoT dashboards, device configuration, billing, live video. Now shipping open-source in the
        margins.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono text-stone-600 dark:text-zinc-400"
      >
        <span>· 3+ years</span>
        <span>· React · Next.js · TypeScript</span>
        <span>
          ·{' '}
          <a href={`mailto:${profile.email}`} className="link">
            get in touch
          </a>
        </span>
      </motion.div>
    </section>
  );
}
