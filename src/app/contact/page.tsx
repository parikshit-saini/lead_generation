import { Suspense } from "react";
import { Mail, Phone, Clock, MessageCircle } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import styles from "./Contact.module.scss";

export const metadata = pageMetadata({
  title: "Contact Us — Get a Lead Sample or Strategy Call",
  description: `Request a redacted lead sample or book a strategy call with ${site.name}. Tell us your industry and targets and we'll reply ${site.contact.responseTime}.`,
  path: "/contact",
});

const steps = [
  { t: "We review your details", d: "A specialist checks fit for your industry and markets." },
  { t: "30-minute strategy call", d: "We discuss criteria, volume, delivery and pricing model." },
  { t: "Blueprint & sample", d: "You receive a written qualification plan and a redacted sample." },
];

export default function ContactPage() {
  return (
    <section className={styles.wrap}>
      <div className={`${styles.bg} grid-backdrop`} aria-hidden="true" />
      <div className="container position-relative">
        <div className="row g-5">
          <div className="col-lg-5">
            <div className="hero-in">
              <p className="eyebrow">Contact</p>
              <h1 className="display-1 mb-4">
                Let&apos;s talk about your <em className="serif">pipeline.</em>
              </h1>
              <p className="lead-text">
                Two quick steps. Tell us what you sell and who you want to reach, and we&apos;ll come back with an honest
                view of what we can deliver.
              </p>
            </div>

            <Reveal delay={0.1}>
              <ol className={styles.steps}>
                {steps.map((s, i) => (
                  <li key={s.t}>
                    <span>{i + 1}</span>
                    <div>
                      <strong>{s.t}</strong>
                      <p>{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className={styles.direct}>
                <li>
                  <Mail size={17} aria-hidden="true" />
                  <a href={`mailto:${site.contact.salesEmail}`}>{site.contact.salesEmail}</a>
                </li>
                <li>
                  <Phone size={17} aria-hidden="true" />
                  <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
                </li>
                {site.contact.whatsapp && (
                  <li>
                    <MessageCircle size={17} aria-hidden="true" />
                    <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer">
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
                <li>
                  <Clock size={17} aria-hidden="true" />
                  <span>{site.contact.hours}</span>
                </li>
              </ul>
            </Reveal>
          </div>
          <div className="col-lg-7">
            <Reveal delay={0.1}>
              <Suspense fallback={<div className={styles.placeholder} />}>
                <EnquiryForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
