'use client';

import { useState } from 'react';

const buttonBase =
  'inline-flex items-center justify-center min-h-[44px] font-mono text-sm px-5 py-2.5 rounded-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

export function ContactActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers: fall back to a hidden textarea.
      const area = document.createElement('textarea');
      area.value = email;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={copyEmail}
          className={`${buttonBase} bg-stone-900 dark:bg-zinc-100 text-stone-50 dark:text-zinc-900 hover:bg-stone-700 dark:hover:bg-zinc-300`}
        >
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
        <a
          href={gmailUrl}
          target="_blank"
          rel="noreferrer"
          className={`${buttonBase} border border-stone-900 dark:border-zinc-100 text-stone-900 dark:text-zinc-100 hover:bg-stone-900/5 dark:hover:bg-white/10`}
        >
          Open in Gmail →
        </a>
      </div>
      <a href={`mailto:${email}`} className="link font-mono text-[13px] text-stone-600 dark:text-zinc-400">
        {email}
      </a>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </div>
  );
}
