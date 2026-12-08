export function FilmRail({ position = 'top' }) {
  const perforations = Array.from({ length: 48 });
  return (
    <div
      className={`pointer-events-none fixed left-0 right-0 z-30 h-10 bg-black flex items-center justify-around px-2 ${
        position === 'top' ? 'top-0 border-b border-neutral-900' : 'bottom-0 border-t border-neutral-900'
      }`}
      aria-hidden="true"
    >
      {perforations.map((_, i) => (
        <span
          key={i}
          className="inline-block h-3 w-5 rounded-sm bg-neutral-100"
          style={{ opacity: 0.92 }}
        />
      ))}
    </div>
  );
}
