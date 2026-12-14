'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { useTheme } from 'next-themes';
import {
  FileText,
  Home,
  Pencil,
  User,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
  ExternalLink,
} from 'lucide-react';
import { profile } from '@/lib/profile';

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, [open]);

  function go(href: string) {
    setOpen(false);
    if (href.startsWith('http') || href.startsWith('mailto:')) {
      window.open(href, href.startsWith('mailto:') ? '_self' : '_blank');
    } else {
      router.push(href);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] bg-black/40 dark:bg-black/60 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <Command
          loop
          className="w-[520px] max-w-[92vw] rounded-xl overflow-hidden border border-stone-300 dark:border-zinc-800 bg-cream-50 dark:bg-[#141014] shadow-2xl"
        >
          <div className="border-b border-stone-200 dark:border-zinc-900">
            <Command.Input
              autoFocus
              placeholder="Jump to…"
              className="w-full px-4 py-3 bg-transparent text-sm text-stone-900 dark:text-zinc-100 placeholder-stone-400 dark:placeholder-zinc-500 outline-none"
            />
          </div>
          <Command.List className="max-h-[420px] overflow-y-auto p-2 text-sm">
            <Command.Empty className="px-3 py-6 text-center text-[13px] text-stone-600 dark:text-zinc-400">
              No results.
            </Command.Empty>

            <Group heading="Pages">
              <Item onSelect={() => go('/')} icon={Home}>Home</Item>
              <Item onSelect={() => go('/#work')} icon={Briefcase}>Work</Item>
              <Item onSelect={() => go('/#writing')} icon={Pencil}>Writing</Item>
              <Item onSelect={() => go('/#about')} icon={User}>About</Item>
            </Group>

            <Group heading="Projects">
              {profile.projects.map((p) => (
                <Item key={p.slug} onSelect={() => go(p.links.caseStudy || p.links.live || '/')} icon={FileText}>
                  <span className="text-stone-600 dark:text-zinc-400 text-[13px] mr-1">·</span>
                  {p.title}
                </Item>
              ))}
            </Group>

            <Group heading="Writing">
              {profile.posts.map((p) => (
                <Item key={p.slug} onSelect={() => go(`/writing/${p.slug}`)} icon={Pencil}>
                  {p.title}
                </Item>
              ))}
            </Group>

            <Group heading="External">
              <Item onSelect={() => go(profile.links.github)} icon={Github} shortcut="↗">GitHub</Item>
              <Item onSelect={() => go(profile.links.linkedin)} icon={Linkedin} shortcut="↗">LinkedIn</Item>
              <Item onSelect={() => go(`mailto:${profile.email}`)} icon={Mail}>Email</Item>
            </Group>

            <Group heading="Theme">
              <Item
                onSelect={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                icon={resolvedTheme === 'dark' ? Sun : Moon}
              >
                Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} theme
              </Item>
            </Group>
          </Command.List>
          <div className="px-3 py-2 border-t border-stone-200 dark:border-zinc-900 flex items-center justify-between text-[13px] font-mono text-stone-600 dark:text-zinc-400">
            <span>↑↓ navigate · ↵ select · esc close</span>
            <span>⌘K</span>
          </div>
        </Command>
      </div>
    </div>
  );
}

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="text-xs font-mono text-stone-600 dark:text-zinc-400 uppercase tracking-wider px-2 pt-3 pb-1 first:pt-1"
    >
      {children}
    </Command.Group>
  );
}

function Item({
  children,
  onSelect,
  icon: Icon,
  shortcut,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex items-center gap-2.5 px-2.5 py-2 rounded cursor-pointer text-stone-700 dark:text-zinc-300 data-[selected=true]:bg-stone-200/70 dark:data-[selected=true]:bg-zinc-800/70 data-[selected=true]:text-stone-900 dark:data-[selected=true]:text-zinc-100"
    >
      <Icon className="w-3.5 h-3.5 shrink-0 opacity-70" />
      <span className="flex-1 truncate">{children}</span>
      {shortcut && (
        <span className="font-mono text-xs text-stone-600 dark:text-zinc-400 border border-stone-300 dark:border-zinc-700 px-1.5 py-0.5 rounded">
          {shortcut}
        </span>
      )}
    </Command.Item>
  );
}
