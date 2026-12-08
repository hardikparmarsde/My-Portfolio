export function Footer() {
  return (
    <footer className="max-w-3xl mx-auto px-6 py-10 border-t border-stone-300 dark:border-zinc-900 text-xs font-mono text-stone-500 dark:text-zinc-500 flex items-center justify-between relative z-[1]">
      <span>Set in EB Garamond &amp; Inter · typeset by hand</span>
      <span>© {new Date().getFullYear()} Hardik Parmar</span>
    </footer>
  );
}
