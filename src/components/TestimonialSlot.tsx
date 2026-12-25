import { FLAGS, TESTIMONIAL } from '../config/site';

/**
 * [OPTIONAL: Add verified client quote]
 * Hidden by default. Only enable (FLAGS.showTestimonial in src/config/site.ts)
 * once you have a real, written-approval client quote. Never publish invented quotes.
 */
export default function TestimonialSlot() {
  if (!FLAGS.showTestimonial) return null;

  return (
    <section aria-label="Client testimonial" className="bg-sage py-16">
      <div className="container-page">
        <figure className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <blockquote className="text-lg font-medium leading-relaxed text-slate-900">“{TESTIMONIAL.quote}”</blockquote>
          <figcaption className="mt-5 text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{TESTIMONIAL.name}</span> · {TESTIMONIAL.title}, {TESTIMONIAL.company}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
