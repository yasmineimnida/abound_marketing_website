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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer: lock scroll, close on Escape, trap focus, restore focus on close.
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

  // When on a legal sub-page, section anchors should return to the home page first.
  const href = (anchor: string) => (onHome ? anchor : `/${anchor}`);
  const loginHref = resolveHref(SITE.appLoginUrl);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-3 pt-2.5 sm:px-5' : 'px-0 pt-0'
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-6 lg:h-[4.5rem] lg:px-8 ${
          scrolled
            ? 'rounded-2xl border border-slate-200/80 bg-white/80 shadow-[0_12px_36px_-12px_rgba(0,46,22,0.14)] backdrop-blur-xl'
            : 'border-b border-slate-200/60 bg-white/95 backdrop-blur-md'
        }`}
      >
        <a href={onHome ? '#top' : '/'} className="shrink-0 rounded-lg" aria-label={`${SITE.productName} home`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={href(link.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={loginHref}
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-brand-700 sm:inline-flex"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Sign In
          </a>
          <a
            href={href('#demo')}
            className="hidden rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-brand-400 hover:to-brand-600 sm:inline-flex"
          >
            Book a Demo
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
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
          className={`fixed inset-0 top-16 z-40 bg-slate-900/40 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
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
          className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-5 pb-6 pt-3 shadow-xl animate-fade-in"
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
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Sign In
            </a>
            <a
              href={href('#demo')}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
