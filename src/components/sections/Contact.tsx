import { profile } from '@/lib/profile';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 text-center pt-6">
      <h2 className="font-display font-bold tracking-tight text-5xl text-stone-900 dark:text-zinc-100 mb-5">Let&rsquo;s build something.</h2>
      <p className="font-sans text-[19px] text-stone-700 dark:text-zinc-400 mb-8 max-w-xl mx-auto">
        Open to SDE-2 frontend roles in Ahmedabad, remote-India, and English-speaking roles in Europe. The quickest way
        to reach me is email — I answer in a day.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="inline-block font-mono text-sm bg-stone-900 dark:bg-zinc-100 text-stone-50 dark:text-zinc-900 px-5 py-2.5 rounded-sm hover:bg-stone-700 dark:hover:bg-zinc-300 transition"
      >
        {profile.email} →
      </a>
      <div className="mt-6 flex items-center justify-center gap-5 text-[13px] font-mono text-stone-600 dark:text-zinc-400">
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          github
        </a>
        <span>·</span>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          linkedin
        </a>
      </div>
    </section>
  );
}
