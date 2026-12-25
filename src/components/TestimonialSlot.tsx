import { FLAGS, TESTIMONIAL } from '../config/site';

/**
 * [OPTIONAL: Add verified client quote]
 * Hidden by default. Only enable (FLAGS.showTestimonial in src/config/site.ts)
 * once you have a real, written-approval client quote. Never publish invented quotes.
 */
export default function TestimonialSlot() {
  if (!FLAGS.showTestimonial) return null;

  return (
    <section aria-label="Client testimonial" className="bg-midnight py-16">
      <div className="container-page">
        <figure className="glass-dark mx-auto max-w-3xl rounded-2xl p-8 text-center">
          <blockquote className="text-lg font-medium leading-relaxed text-white">“{TESTIMONIAL.quote}”</blockquote>
          <figcaption className="mt-5 text-sm text-brand-200/80">
            <span className="font-semibold text-white">{TESTIMONIAL.name}</span> · {TESTIMONIAL.title}, {TESTIMONIAL.company}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
