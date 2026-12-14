import { profile } from '@/lib/profile';
import { ProjectBlock } from '@/components/sections/ProjectBlock';

export const metadata = {
  title: 'Projects — Hardik Parmar',
  description: 'Selected open-source work.',
};

export default function ProjectsPage() {
  return (
    <div className="pt-20 pb-20">
      <div className="text-[13px] font-mono accent uppercase tracking-[0.25em] mb-5">· Chapter 02 — Work</div>
      <h1 className="font-display font-bold tracking-tight text-6xl text-stone-900 dark:text-zinc-100 mb-3">Selected work.</h1>
      <p className="font-sans text-[20px] text-stone-700 dark:text-zinc-400 max-w-xl mb-14">
        Everything I&rsquo;ve shipped and still vouch for. Numbers on live apps are measured on production, not promised.
      </p>
      {profile.projects.map((p, i) => (
        <div key={p.slug}>
          <ProjectBlock project={p} index={i} />
          {i < profile.projects.length - 1 && <div className="divider mb-16" />}
        </div>
      ))}
    </div>
  );
}
