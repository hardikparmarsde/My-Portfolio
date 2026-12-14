import { profile } from '@/lib/profile';

export function Experience() {
  return (
    <section>
      <h2 className="font-display font-bold tracking-tight text-4xl text-stone-900 dark:text-zinc-100 mb-8">A little history.</h2>
      <ol className="space-y-10">
        {profile.experience.map((e) => (
          <li key={e.role + e.company} className="grid grid-cols-[120px_1fr] gap-6">
            <div className="font-mono text-[13px] text-stone-600 dark:text-zinc-400 pt-1 whitespace-pre-line">
              {e.period.replace(' → ', ' →\n')}
            </div>
            <div>
              <div className="font-display font-bold tracking-tight text-xl text-stone-900 dark:text-zinc-100">{e.role}</div>
              <div className="text-sm font-mono text-stone-600 dark:text-zinc-400 mb-2">
                {e.company}
                {e.location ? ` · ${e.location}` : ''}
              </div>
              <p className="text-[15.5px] text-stone-700 dark:text-zinc-400 leading-relaxed">{e.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
