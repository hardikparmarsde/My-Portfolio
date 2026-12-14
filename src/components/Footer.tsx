export function Footer() {
  return (
    <footer className="max-w-3xl mx-auto px-6 py-10 border-t border-stone-300 dark:border-zinc-900 text-[13px] font-mono text-stone-600 dark:text-zinc-400 flex items-center justify-between relative z-[1]">
      <span>Set in Space Grotesk &amp; Inter · typeset by hand</span>
      <span>© {new Date().getFullYear()} Hardik Parmar</span>
    </footer>
  );
}
