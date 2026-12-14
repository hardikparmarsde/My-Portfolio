import Link from 'next/link';
import { profile } from '@/lib/profile';

export const metadata = {
  title: 'Writing — Hardik Parmar',
  description: 'Notes on frontend engineering, CRDTs, AI interfaces, and the craft of shipping.',
};

export default function WritingPage() {
  return (
    <div className="pt-20 pb-20">
      <div className="text-[13px] font-mono accent uppercase tracking-[0.25em] mb-5">· Chapter 03 — Writing</div>
      <h1 className="font-display font-bold tracking-tight text-6xl text-stone-900 dark:text-zinc-100 mb-3">On writing.</h1>
      <p className="font-sans text-[20px] text-stone-700 dark:text-zinc-400 max-w-xl mb-14">
        Short essays on the things I&rsquo;ve had to figure out — rich-text editors, offline sync, AI UI patterns, and
        the perf details most portfolios skip.
      </p>

      <ul className="space-y-10">
        {profile.posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} className="block group">
              <div className="text-[13px] font-mono text-stone-600 dark:text-zinc-400 mb-1">
                {post.date} · {post.readTime}
              </div>
              <h3 className="font-display font-bold tracking-tight text-3xl text-stone-900 dark:text-zinc-100 group-hover:accent transition mb-2">
                {post.title}
              </h3>
              <p className="font-sans text-[18px] leading-relaxed text-stone-700 dark:text-zinc-400 max-w-xl">
                {post.excerpt}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
