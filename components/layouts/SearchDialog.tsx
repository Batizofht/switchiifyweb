'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { searchIndex, searchSite, suggestedHrefs, type SearchEntry } from '@/lib/searchIndex';
import { ArrowRight, ArrowUpRight } from '@/components/ui/icons';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

const suggestions = suggestedHrefs
  .map((href) => searchIndex.find((e) => e.href === href))
  .filter((e): e is SearchEntry => Boolean(e));

export function SearchIcon({ className = 'w-[18px] h-[18px]' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const results = useMemo(() => searchSite(query), [query]);
  const hasQuery = query.trim().length > 0;
  const sections = hasQuery
    ? [
        { label: 'Pages', items: results.pages },
        { label: 'Blog', items: results.posts },
      ].filter((s) => s.items.length > 0)
    : [{ label: 'Suggested', items: suggestions }];
  const flat = sections.flatMap((s) => s.items);

  // Fresh state on every open comes from the parent remounting this component (key).
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (entry: SearchEntry) => {
    onClose();
    if (entry.external) window.open(entry.href, '_blank', 'noopener,noreferrer');
    else router.push(entry.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, flat.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && flat[active]) {
      e.preventDefault();
      go(flat[active]);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  let rowIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
          onMouseDown={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search Switchiify"
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
            className="mx-4 sm:mx-auto mt-20 md:mt-28 max-w-2xl rounded-xl border border-line-strong bg-surface shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 border-b border-line">
              <SearchIcon className="w-5 h-5 text-zinc-500 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Search pages and blog posts"
                aria-label="Search"
                aria-controls="search-results"
                className="flex-1 h-14 bg-transparent text-white text-base placeholder:text-zinc-500 outline-none"
              />
              <kbd className="hidden sm:block text-[11px] text-zinc-500 border border-line rounded px-1.5 py-0.5">Esc</kbd>
            </div>

            <div id="search-results" className="max-h-[60vh] overflow-y-auto py-2">
              {sections.map((section) => (
                <div key={section.label} className="py-1">
                  <p className="eyebrow px-5 py-2">{section.label}</p>
                  <ul>
                    {section.items.map((entry) => {
                      rowIndex += 1;
                      const i = rowIndex;
                      const selected = i === active;
                      return (
                        <li key={entry.href}>
                          <button
                            type="button"
                            onMouseEnter={() => setActive(i)}
                            onClick={() => go(entry)}
                            className={`w-full text-left flex items-center gap-4 px-5 py-3 transition-colors ${
                              selected ? 'bg-white/[0.06]' : ''
                            }`}
                          >
                            <span className="flex-1 min-w-0">
                              <span className="block text-[15px] text-white truncate">{entry.title}</span>
                              <span className="block text-sm text-zinc-500 truncate">{entry.description}</span>
                            </span>
                            {entry.external ? (
                              <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 ${selected ? 'text-white' : 'text-zinc-600'}`} />
                            ) : (
                              <ArrowRight className={`w-4 h-4 shrink-0 ${selected ? 'text-white' : 'text-zinc-600'}`} />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}

              {hasQuery && flat.length === 0 && (
                <div className="px-5 py-10 text-center">
                  <p className="text-white mb-1">No results for &ldquo;{query.trim()}&rdquo;</p>
                  <p className="text-sm text-zinc-500">
                    Try another word, or{' '}
                    <Link href="/contact" onClick={onClose} className="text-white underline underline-offset-4">
                      ask us directly
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-5 px-5 py-3 border-t border-line text-[11px] text-zinc-500">
              <span>↑↓ to move</span>
              <span>Enter to open</span>
              <span className="ml-auto">Ctrl K to search anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
