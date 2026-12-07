import { Check } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";
import styles from "./CtaBand.module.scss";

type Props = {
  title?: string;
  text?: string;
};

const next = [
  "A 30-minute call to understand your offer and markets",
  "A written qualification blueprint for your review",
  "A redacted sample of what your leads will look like",
];

export default function CtaBand({
  title = "See what a qualified lead looks like for your business.",
  text = "Tell us who you sell to. We'll come back with a qualification blueprint, an honest view of volume, and a redacted sample lead. No obligation.",
}: Props) {
  return (
    <section className="section-sm" aria-labelledby="cta-title">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <div className={styles.orb} aria-hidden="true" />
            <div className="row g-5 align-items-center position-relative">
              <div className="col-lg-7">
                <h2 id="cta-title" className={styles.title}>
                  {title}
                </h2>
                <p className={styles.text}>{text}</p>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <ButtonLink href="/contact?intent=sample" variant="light">
                    Get a lead sample
                  </ButtonLink>
                  <ButtonLink href="/contact?intent=call" variant="ghost-light" arrow={false}>
                    Book a strategy call
                  </ButtonLink>
                </div>
              </div>
              <div className="col-lg-5">
                <div className={styles.next}>
                  <p className={styles.nextTitle}>What happens next</p>
                  <ol>
                    {next.map((n, i) => (
                      <li key={n}>
                        <span>{i + 1}</span>
                        {n}
                      </li>
                    ))}
                  </ol>
                  <p className={styles.reply}>
                    <Check size={14} aria-hidden="true" /> We reply {site.contact.responseTime}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
