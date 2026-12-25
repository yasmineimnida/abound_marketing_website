import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  id?: string;
}

export default function SectionHeading({ eyebrow, title, description, align = 'center', tone = 'light', id }: SectionHeadingProps) {
  const dark = tone === 'dark';
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${
          dark ? 'bg-white/10 text-gold-300 ring-1 ring-white/15' : 'bg-brand-50 text-brand-700 ring-1 ring-brand-100'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-gold-400' : 'bg-brand-600'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${dark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-brand-100' : 'text-slate-600'}`}>{description}</p>
      )}
    </div>
  );
}
