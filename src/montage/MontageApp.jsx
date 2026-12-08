import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { FilmRail } from './FilmRail';
import { Hero } from './Hero';
import { Filmstrip } from './Filmstrip';
import { ContributionStrip } from './ContributionStrip';
import { Closing } from './Closing';

export function MontageApp() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f5f1e8] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 overflow-x-clip">
      {/* ruled-paper background */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(60,60,80,0.08) 31px, rgba(60,60,80,0.08) 32px)',
        }}
      />
      {/* subtle grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <FilmRail position="top" />
      <FilmRail position="bottom" />

      <main className={`relative pt-14 pb-14 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <Hero profile={profile} />
        <Filmstrip projects={profile.projects} />
        <ContributionStrip />
        <Closing profile={profile} />
      </main>
    </div>
  );
}
