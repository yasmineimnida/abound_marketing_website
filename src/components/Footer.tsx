import { LogIn } from 'lucide-react';
import Logo, { AboundGroupBadge } from './ui/Logo';
import { BRAND, SITE, isPlaceholder, resolveHref } from '../config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const privacy = resolveHref(SITE.privacyPolicyUrl, '#/privacy');
  const terms = resolveHref(SITE.termsUrl, '#/terms');
  const onHome = !window.location.hash.startsWith('#/');
  const a = (anchor: string) => (onHome ? anchor : `/${anchor}`);

  const columns = [
    {
      title: 'Platform',
      links: [
        { label: 'Close-Out Builder', href: a('#features') },
        { label: 'Close-Out PDF Engine', href: a('#closeout-pdf') },
        { label: 'Field Crew Mobile App', href: a('#mobile-app') },
        { label: 'Pipeline & Calendar', href: a('#features') },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'How It Works', href: a('#how-it-works') },
        { label: 'For Teams', href: a('#teams') },
        { label: 'FAQ', href: a('#faq') },
        { label: 'Book a Demo', href: a('#demo') },
      ],
    },
    {
      title: 'Contact',
      links: [
        { label: SITE.contactEmail, href: isPlaceholder(SITE.contactEmail) ? a('#demo') : `mailto:${SITE.contactEmail}` },
        { label: SITE.phoneNumber, href: isPlaceholder(SITE.phoneNumber) ? a('#demo') : `tel:${SITE.phoneNumber.replace(/[^\d+]/g, '')}` },
        { label: SITE.companyLocation, href: '' },
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-x-clip bg-midnight text-brand-100/80">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="photo-fade-top pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-18 select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-midnight via-midnight/90 to-[#020c07]"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-400/25 to-transparent" aria-hidden="true" />
      </div>
      <div className="container-page relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <Logo variant="white" />
            <div className="mt-4">
              <AboundGroupBadge />
            </div>
            <p className="mt-5 text-sm leading-relaxed text-brand-100">
              {SITE.productName} is a telecom installation tracking, field operations, and automated Close-Out Package platform by{' '}
              {SITE.companyName}.
            </p>
            <a
              href={resolveHref(SITE.appLoginUrl)}
              className="glass-dark mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/30"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" /> App Sign-In
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-white">{col.title}</h2>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label} className="break-words text-sm">
                      {l.href ? (
                        <a href={l.href} className="text-brand-100 transition-colors hover:text-gold-300">
                          {l.label}
                        </a>
                      ) : (
                        <span className="text-brand-100">{l.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-brand-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.companyName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <a href={privacy} className="hover:text-gold-300">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href={terms} className="hover:text-gold-300">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
