import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

/**
 * Renders only when real testimonials are added to src/content/site.ts.
 * Never fill this with invented quotes.
 */
export default function Testimonials() {
  if (!site.testimonials.length) return null;
  return (
    <section className="section bg-soft" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading eyebrow="Client perspective" title={<span id="testimonials-title">In their words</span>} />
        <div className="row g-4 mt-4">
          {site.testimonials.map((t) => (
            <div key={t.name} className="col-md-6 col-lg-4">
              <figure className="h-100 p-4 bg-white rounded-4 border" style={{ borderColor: "var(--q-line)" }}>
                <Quote size={22} color="var(--q-accent)" aria-hidden="true" />
                <blockquote className="my-3 text-ink">{t.quote}</blockquote>
                <figcaption className="small text-muted-q">
                  <strong className="text-ink">{t.name}</strong>, {t.role}, {t.company}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
