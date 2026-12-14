import { notFound } from 'next/navigation';
import Link from 'next/link';
import { profile } from '@/lib/profile';
import { ProjectBlock } from '@/components/sections/ProjectBlock';

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return profile.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const project = profile.projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Not found' };
  return {
    title: `${project.title} — Hardik Parmar`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = profile.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="pt-20 pb-20">
      <Link
        href="/projects"
        className="inline-block text-[13px] font-mono text-stone-600 dark:text-zinc-400 hover:text-stone-900 dark:hover:text-zinc-100 transition mb-10"
      >
        ← all projects
      </Link>

      <div className="text-[13px] font-mono accent uppercase tracking-[0.25em] mb-5">
        · Case study · {project.date}
      </div>
      <h1 className="font-display font-bold tracking-tight text-6xl text-stone-900 dark:text-zinc-100 mb-3">{project.title}</h1>
      <p className="font-sans text-[22px] leading-[1.4] text-stone-800 dark:text-zinc-200 mb-10 max-w-xl">
        {project.tagline}.
      </p>

      <div className="divider my-10 w-24" />

      <ProjectBlock project={project} index={0} />

      <div className="mt-16 p-6 bg-stone-900/[0.04] dark:bg-white/[0.03] rounded-sm font-sans text-[18px] text-stone-700 dark:text-zinc-400">
        Full write-up coming soon — problem, approach, decisions, results, what I&rsquo;d do differently.
        In the meantime the live app &amp; source are the most honest documentation.
      </div>
    </article>
  );
}
