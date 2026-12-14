import { notFound } from 'next/navigation';
import Link from 'next/link';
import { profile } from '@/lib/profile';

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return profile.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const post = profile.posts.find((p) => p.slug === slug);
  if (!post) return { title: 'Not found' };
  return {
    title: `${post.title} — Hardik Parmar`,
    description: post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = profile.posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="pt-20 pb-20">
      <Link
        href="/writing"
        className="inline-block text-[13px] font-mono text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 transition mb-10"
      >
        ← all writing
      </Link>

      <div className="text-[13px] font-mono accent uppercase tracking-[0.25em] mb-5">
        · {post.date} · {post.readTime}
      </div>
      <h1 className="font-display font-bold tracking-tight text-5xl md:text-6xl text-stone-900 dark:text-zinc-100 leading-[0.95] mb-6">
        {post.title}
      </h1>
      <p className="font-sans text-[22px] leading-[1.45] text-stone-700 dark:text-zinc-400 max-w-xl mb-12">
        {post.excerpt}
      </p>

      <div className="divider my-10 w-24" />

      <div className="font-sans text-[18px] text-stone-700 dark:text-zinc-400 max-w-xl">
        Draft in progress. The full essay lands here shortly.
      </div>
    </article>
  );
}
