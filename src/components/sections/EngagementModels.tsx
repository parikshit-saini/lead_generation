import { Check } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import { engagementModels } from "@/content/common";
import styles from "./EngagementModels.module.scss";

export default function EngagementModels() {
  return (
    <div className="row g-4 align-items-stretch">
      {engagementModels.map((m, i) => (
        <div key={m.name} className="col-lg-4">
          <Reveal delay={i * 0.08} className="h-100">
            <article className={`${styles.card} ${m.featured ? styles.featured : ""}`}>
              <span className={styles.tag}>{m.tag}</span>
              <h3 className={styles.name}>{m.name}</h3>
              <p className={styles.text}>{m.text}</p>
              <p className={styles.price}>
                Quoted per campaign
                <small>Based on industry, geography, criteria and volume</small>
              </p>
              <ul className={styles.points}>
                {m.points.map((p) => (
                  <li key={p}>
                    <Check size={16} aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href={`/contact?intent=call&model=${encodeURIComponent(m.name)}`}
                variant={m.featured ? "primary" : "secondary"}
                className="q-btn--block mt-auto"
              >
                Get a proposal
              </ButtonLink>
            </article>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
