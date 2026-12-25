import { useEffect, useRef, useState } from 'react';
import { LogIn, Menu, X } from 'lucide-react';
import Logo from './ui/Logo';
import { NAV_LINKS, SITE, resolveHref } from '../config/site';

export default function Navbar({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toggleEl = toggleRef.current;
    document.body.style.overflow = 'hidden';
    const focusables = () =>
      Array.from(drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key === 'Tab') {
        const els = focusables();
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      toggleEl?.focus();
    };
  }, [open]);

  const href = (anchor: string) => (onHome ? anchor : `/${anchor}`);
  const loginHref = resolveHref(SITE.appLoginUrl);
  const darkHeader = onHome && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        darkHeader ? 'bg-midnight/90 backdrop-blur-md' : 'px-3 pt-2.5 sm:px-5'
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-6 lg:h-[4.75rem] lg:px-8 ${
          darkHeader
            ? 'border-b border-white/10'
            : 'rounded-2xl border border-slate-200/85 bg-white/88 shadow-[0_14px_38px_-12px_rgba(5,22,14,0.18)] backdrop-blur-xl'
        }`}
      >
        <a href={onHome ? '#top' : '/'} className="shrink-0 rounded-lg" aria-label={`${SITE.productName} home`}>
          <Logo variant={darkHeader ? 'white' : 'color'} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={href(link.href)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  darkHeader
                    ? 'text-white/80 hover:bg-white/10 hover:text-white'
                    : 'text-slate-700 hover:bg-brand-50 hover:text-brand-600'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={loginHref}
            className={`hidden items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] transition-colors sm:inline-flex ${
              darkHeader ? 'text-white/85 hover:text-brand-400' : 'text-slate-700 hover:text-brand-600'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            Sign In
          </a>
          <a
            href={href('#demo')}
            className="hidden rounded-lg bg-gradient-to-r from-brand-400 to-brand-500 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-midnight shadow-[0_10px_28px_-8px_rgba(0,208,104,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:inline-flex"
          >
            Schedule a Demo
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden ${
              darkHeader ? 'text-white hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'
            }`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`lg:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div
          className={`fixed inset-0 top-16 z-40 bg-midnight/60 backdrop-blur-xs transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
        <div
          id="mobile-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          hidden={!open}
          className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-6 pt-3 shadow-2xl animate-fade-in"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={href(link.href)}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 border-t border-slate-200 pt-4">
            <a
              href={loginHref}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-slate-700"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In
            </a>
            <a
              href={href('#demo')}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-brand-400 to-brand-500 px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-midnight"
            >
              Schedule a Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
