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
          dark ? 'text-gold-300' : 'text-brand-600'
        }`}
      >
        <span
          className={`h-0.5 w-6 rounded-full ${
            dark ? 'bg-gradient-to-r from-brand-400 to-gold-400' : 'bg-gradient-to-r from-brand-500 to-gold-400'
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${dark ? 'text-white' : 'text-slate-900'}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/85' : 'text-slate-600'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
