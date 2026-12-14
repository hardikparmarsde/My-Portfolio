import Image from 'next/image';
import { profile } from '@/lib/profile';

export function About() {
  return (
    <section id="about" className="scroll-mt-16">
      <h2 className="font-display font-bold tracking-tight text-4xl text-stone-900 dark:text-zinc-100 mb-8">A little more.</h2>

      <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-10 items-start">
        {/* Portrait */}
        <figure className="shrink-0">
          <div className="relative w-[180px] aspect-[4/5] overflow-hidden rounded-sm shadow-[0_8px_30px_-10px_rgba(0,0,0,0.3)] ring-1 ring-stone-300/50 dark:ring-zinc-800">
            <Image
              src="/hardik-portrait.png"
              alt="Hardik Parmar"
              fill
              sizes="180px"
              priority
              className="object-cover grayscale-[0.15] contrast-[1.02]"
            />
          </div>
          <figcaption className="mt-3 font-mono text-xs uppercase tracking-widest text-stone-600 dark:text-zinc-400 text-center">
            · Hardik, 2026
          </figcaption>
        </figure>

        {/* Prose */}
        <div className="space-y-5 font-sans text-[18px] leading-relaxed text-stone-800 dark:text-zinc-200">
          {profile.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-14">
        {profile.about.focusAreas.map((a) => (
          <div key={a.title}>
            <div className="text-[13px] font-mono accent uppercase tracking-widest mb-2">{a.kicker}</div>
            <div className="font-display font-bold tracking-tight text-xl text-stone-900 dark:text-zinc-100 mb-1">{a.title}</div>
            <p className="text-sm text-stone-700 dark:text-zinc-400 leading-relaxed">{a.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
