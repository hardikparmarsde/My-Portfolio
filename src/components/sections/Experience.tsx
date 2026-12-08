import { profile } from '@/lib/profile';

export function Experience() {
  return (
    <section>
      <h2 className="font-serif italic text-4xl text-stone-900 dark:text-zinc-100 mb-8">A little history.</h2>
      <ol className="space-y-10">
        {profile.experience.map((e) => (
          <li key={e.role + e.company} className="grid grid-cols-[120px_1fr] gap-6">
            <div className="font-mono text-xs text-stone-500 dark:text-zinc-500 pt-1 whitespace-pre-line">
              {e.period.replace(' → ', ' →\n')}
            </div>
            <div>
              <div className="font-serif italic text-xl text-stone-900 dark:text-zinc-100">{e.role}</div>
              <div className="text-sm font-mono text-stone-500 dark:text-zinc-500 mb-2">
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
