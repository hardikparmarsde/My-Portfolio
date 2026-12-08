import Link from 'next/link';
import { profile } from '@/lib/profile';
import { ProjectBlock } from './ProjectBlock';

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-16">
      <div className="flex items-baseline justify-between mb-10">
        <h2 className="font-serif italic text-4xl text-stone-900 dark:text-zinc-100">Selected work.</h2>
        <Link
          href="/projects"
          className="text-xs font-mono text-stone-500 dark:text-zinc-500 hover:text-stone-900 dark:hover:text-zinc-100 transition"
        >
          all projects →
        </Link>
      </div>

      {profile.projects.map((project, i) => (
        <div key={project.slug}>
          <ProjectBlock project={project} index={i} />
          {i < profile.projects.length - 1 && <div className="divider mb-16" />}
        </div>
      ))}
    </section>
  );
}
