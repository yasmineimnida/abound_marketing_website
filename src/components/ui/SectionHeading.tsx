import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  id,
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p
        className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] ${
          dark ? 'text-gold-400' : 'text-brand-600'
        }`}
      >
        <span className={`h-px w-5 ${dark ? 'bg-gold-400' : 'bg-brand-600'}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${dark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-brand-100' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
