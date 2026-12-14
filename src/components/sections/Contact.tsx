import { profile } from '@/lib/profile';
import { ContactActions } from './ContactActions';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 text-center pt-6">
      <h2 className="font-display font-bold tracking-tight text-5xl text-stone-900 dark:text-zinc-100 mb-5">Let&rsquo;s build something.</h2>
      <p className="font-sans text-[19px] text-stone-700 dark:text-zinc-400 mb-8 max-w-xl mx-auto">
        Open to SDE-2 frontend roles anywhere in India (on-site, hybrid or remote) and English-speaking roles in Europe. The quickest way
        to reach me is email — I answer in a day.
      </p>
      <ContactActions email={profile.email} />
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
