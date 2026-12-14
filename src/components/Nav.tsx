import Link from 'next/link';
import { ThemeToggle } from './ThemeToggle';

export function Nav() {
  return (
    <nav className="max-w-3xl mx-auto px-6 pt-8 flex items-center justify-between text-[13px] font-mono text-stone-600 dark:text-zinc-400 relative z-10">
      <Link href="/" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
        Hardik Parmar — Frontend Engineer
      </Link>
      <div className="flex items-center gap-5">
        <Link href="/#work" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          work
        </Link>
        <Link href="/#writing" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          writing
        </Link>
        <Link href="/#about" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          about
        </Link>
        <Link href="/#contact" className="hover:text-stone-900 dark:hover:text-zinc-100 transition">
          contact
        </Link>
        <span className="text-stone-300 dark:text-zinc-700">|</span>
        <ThemeToggle />
      </div>
    </nav>
  );
}
