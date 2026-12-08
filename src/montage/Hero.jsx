import { motion } from 'framer-motion';

export function Hero({ profile }) {
  const title = profile.title || 'Frontend Engineer';
  return (
    <section className="relative min-h-[88vh] flex flex-col justify-center items-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, letterSpacing: '0.35em' }}
        animate={{ opacity: 1, letterSpacing: '0.12em' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="text-[11px] uppercase tracking-[0.3em] text-neutral-500 font-mono mb-6"
      >
        Reel No. 01 · {new Date().getFullYear()} · hardikparmarsde
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="font-serif italic text-6xl md:text-8xl leading-[0.95] tracking-tight text-neutral-900 dark:text-neutral-100"
      >
        {profile.name}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="my-8 h-px w-40 bg-neutral-400 origin-left"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-sm md:text-base font-mono text-neutral-700 dark:text-neutral-300 max-w-md"
      >
        {title.toUpperCase()}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-16 text-[10px] font-mono text-neutral-500"
      >
        ↓ Scroll to roll the film
      </motion.div>
    </section>
  );
}
