import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

/**
 * Quote cards render only when real testimonials are added to src/content/site.ts.
 * Never fill this with invented quotes.
 */
export default function Testimonials() {
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Client testimonials"
          title={<span id="testimonials-title">What Our Clients Say</span>}
          intro="We believe long-term partnerships are built through communication, consistency and quality. Our commitment is to provide reliable support and meaningful business opportunities that help our clients grow."
        />
        {site.testimonials.length > 0 && (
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
        )}
      </div>
    </section>
  );
}
