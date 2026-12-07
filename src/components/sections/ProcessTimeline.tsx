import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/content/common";
import styles from "./ProcessTimeline.module.scss";

export default function ProcessTimeline() {
  return (
    <ol className={styles.track}>
      {processSteps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.08} className={styles.step}>
          <div className={styles.marker}>
            <span>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <p className={styles.time}>{s.time}</p>
          <h3 className={styles.title}>{s.title}</h3>
          <p className={styles.text}>{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
