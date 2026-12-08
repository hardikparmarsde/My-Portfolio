import { profile } from '@/lib/profile';

export function About() {
  return (
    <section id="about" className="scroll-mt-16">
      <h2 className="font-serif italic text-4xl text-stone-900 dark:text-zinc-100 mb-8">A little more.</h2>
      <div className="space-y-5 font-serif text-[18px] leading-relaxed text-stone-800 dark:text-zinc-200">
        {profile.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-14">
        {profile.about.focusAreas.map((a) => (
          <div key={a.title}>
            <div className="text-xs font-mono accent uppercase tracking-widest mb-2">{a.kicker}</div>
            <div className="font-serif italic text-xl text-stone-900 dark:text-zinc-100 mb-1">{a.title}</div>
            <p className="text-sm text-stone-700 dark:text-zinc-400 leading-relaxed">{a.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
