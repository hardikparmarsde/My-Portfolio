'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { profile } from '@/lib/profile';

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-16">
      <div className="flex items-baseline justify-between mb-8">
        <h2 className="font-display font-bold tracking-tight text-4xl text-stone-900 dark:text-zinc-100">On writing.</h2>
        <Link
          href="/writing"
          className="text-[13px] font-mono text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 transition"
        >
          all posts →
        </Link>
      </div>

      <ul className="space-y-6">
        {profile.posts.map((post, i) => (
          <motion.li
            key={post.slug}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <Link href={`/writing/${post.slug}`} className="block group">
              <div className="text-[13px] font-mono text-stone-600 dark:text-zinc-400 mb-1">
                {post.date} · {post.readTime}
              </div>
              <h3 className="font-display font-bold tracking-tight text-2xl text-stone-900 dark:text-zinc-100 group-hover:accent transition mb-1">
                {post.title}
              </h3>
              <p className="font-sans text-[17px] leading-relaxed text-stone-700 dark:text-zinc-400">
                {post.excerpt}
              </p>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
