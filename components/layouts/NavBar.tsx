'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { MegaMenu, type MenuPanel } from './MegaMenu';
import { SearchDialog, SearchIcon } from './SearchDialog';
import { companyGroups, serviceGroups, type NavGroup } from '@/lib/navigation';
import { ArrowUpRight, ChevronDown } from '@/components/ui/icons';

type NavItem =
  | { label: string; panel: MenuPanel }
  | { label: string; href: string; external?: boolean };

const navItems: NavItem[] = [
  { label: 'Services', panel: 'services' },
  { label: 'Gemingar', href: '/gemingar' },
  { label: 'OpenSpace', href: '/openspace' },
  { label: 'Neuro AI', href: '/neuroai' },
  { label: 'Spandbox', href: 'https://spandbox.com', external: true },
  { label: 'Company', panel: 'company' },
];

const mobileGroups: { id: MenuPanel; label: string; groups: NavGroup[] }[] = [
  { id: 'services', label: 'Services', groups: serviceGroups },
  { id: 'company', label: 'Company', groups: companyGroups },
];

export function NavBar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<MenuPanel | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuPanel | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchKey, setSearchKey] = useState(0);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const solid = scrolled || panel !== null || mobileOpen;

  const closeAll = useCallback(() => {
    setPanel(null);
    setMobileOpen(false);
    setMobileSection(null);
    setSearchOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes (state adjusted during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setPanel(null);
    setMobileOpen(false);
    setMobileSection(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAll();
        return;
      }
      const target = e.target as HTMLElement;
      const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setPanel(null);
        setMobileOpen(false);
        setSearchKey((k) => k + 1);
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeAll]);

  // Lock page scroll behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openPanel = (p: MenuPanel) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setPanel(p);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPanel(null), 140);
  };

  const linkClass = 'text-[14px] font-medium text-zinc-300 hover:text-white transition-colors';

  return (
    <>
      <header
        onMouseLeave={scheduleClose}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          solid ? 'bg-black/85 backdrop-blur-xl border-b border-line' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="shell flex items-center justify-between h-16 gap-6" aria-label="Main">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="Switchiify home">
            <Image src="/officiallogo-mark-white.png" alt="" width={30} height={16} className="object-contain" />
            <span className="text-[15px] font-semibold tracking-tight text-white">Switchiify</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label}>
                {'panel' in item ? (
                  <button
                    type="button"
                    onMouseEnter={() => openPanel(item.panel)}
                    onClick={() => setPanel(panel === item.panel ? null : item.panel)}
                    aria-expanded={panel === item.panel}
                    className={`flex items-center gap-1 ${linkClass} ${panel === item.panel ? 'text-white' : ''}`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${panel === item.panel ? 'rotate-180' : ''}`}
                    />
                  </button>
                ) : item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={scheduleClose}
                    className={`flex items-center gap-1 ${linkClass}`}
                  >
                    {item.label}
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    onMouseEnter={scheduleClose}
                    className={`${linkClass} ${pathname.startsWith(item.href) ? 'text-white' : ''}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 lg:gap-2">
            <button
              type="button"
              onClick={() => {
                setPanel(null);
                setMobileOpen(false);
                setSearchKey((k) => k + 1);
                setSearchOpen(true);
              }}
              aria-label="Search"
              title="Search (Ctrl K)"
              className="p-2 text-zinc-300 hover:text-white transition-colors"
            >
              <SearchIcon />
            </button>
            <Link href="/signin" className={`hidden lg:inline-flex px-3 ${linkClass}`}>
              Sign in
            </Link>
            <a
              href="https://app.spandbox.com/register"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center h-9 px-4 rounded-full bg-white text-black text-[13px] font-semibold hover:bg-zinc-200 transition-colors"
            >
              Join OpenSpace
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden -mr-2 p-2 text-white"
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                ) : (
                  <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        <div className="hidden lg:block" onMouseEnter={() => panel && openPanel(panel)}>
          <MegaMenu panel={panel} onNavigate={closeAll} />
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="lg:hidden h-[calc(100dvh-4rem)] overflow-y-auto bg-black"
            >
              <div className="shell py-6 flex flex-col">
                {mobileGroups.map(({ id, label, groups }) => (
                  <div key={id} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setMobileSection(mobileSection === id ? null : id)}
                      aria-expanded={mobileSection === id}
                      className="w-full flex items-center justify-between py-4 text-lg font-medium text-white"
                    >
                      {label}
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-500 transition-transform ${mobileSection === id ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {mobileSection === id && (
                      <div className="pb-5 space-y-6">
                        {groups.map((group) => (
                          <div key={group.title}>
                            <p className="eyebrow mb-3">{group.title}</p>
                            <ul className="space-y-2.5">
                              {group.links.map((link) => (
                                <li key={link.href}>
                                  {link.external ? (
                                    <a
                                      href={link.href}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 text-zinc-300"
                                    >
                                      {link.label}
                                      <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                                    </a>
                                  ) : (
                                    <Link href={link.href} onClick={closeAll} className="text-zinc-300">
                                      {link.label}
                                    </Link>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {navItems
                  .filter((item): item is { label: string; href: string; external?: boolean } => 'href' in item)
                  .map((item) =>
                    item.external ? (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 py-4 border-b border-line text-lg font-medium text-white"
                      >
                        {item.label}
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                      </a>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={closeAll}
                        className="py-4 border-b border-line text-lg font-medium text-white"
                      >
                        {item.label}
                      </Link>
                    )
                  )}

                <div className="pt-8 flex flex-col gap-3">
                  <a
                    href="https://app.spandbox.com/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-12 rounded-full bg-white text-black font-semibold flex items-center justify-center"
                  >
                    Join OpenSpace
                  </a>
                  <Link
                    href="/signin"
                    onClick={closeAll}
                    className="h-12 rounded-full border border-white/30 text-white font-semibold flex items-center justify-center"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <SearchDialog key={searchKey} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
