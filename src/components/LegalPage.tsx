import { ArrowLeft } from 'lucide-react';
import { SITE } from '../config/site';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: 'Overview', p: `[PRIVACY_POLICY_CONTENT] — Replace this placeholder with ${SITE.companyName}'s approved privacy policy, or set SITE.privacyPolicyUrl in src/config/site.ts to link to an externally hosted policy.` },
      { h: 'Information we collect', p: 'Describe the information collected through this website (e.g. demo request form fields: name, work email, company, role, crew/site volume, notes).' },
      { h: 'How we use information', p: 'Describe how demo request information is used, stored, and retained, and any third-party processors (e.g. form provider, email service).' },
      { h: 'Contact', p: `Questions about this policy: ${SITE.contactEmail}` },
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      { h: 'Overview', p: `[TERMS_CONTENT] — Replace this placeholder with ${SITE.companyName}'s approved website terms, or set SITE.termsUrl in src/config/site.ts to link to externally hosted terms.` },
      { h: 'Use of this website', p: 'Describe acceptable use of this marketing website and its content.' },
      { h: 'Platform agreements', p: `Use of the ${SITE.productName} platform is governed by your separate customer agreement with ${SITE.companyName}.` },
      { h: 'Contact', p: `Questions about these terms: ${SITE.contactEmail}` },
    ],
  },
} as const;

export default function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const c = CONTENT[kind];
  return (
    <section aria-labelledby="legal-heading" className="bg-sage py-16 sm:py-24">
      <div className="container-page max-w-3xl">
        <a href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
        </a>
        <h1 id="legal-heading" className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          {c.title}
        </h1>
        <p className="mt-3 inline-block rounded-md bg-gold-200 px-2.5 py-1 text-xs font-semibold text-brand-900">Placeholder — not legal advice</p>
        <div className="mt-10 space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          {c.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-lg font-semibold">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-slate-600">{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
