import { Check, PhoneCall, Mail, MessageSquare } from "lucide-react";
import styles from "./ServiceVisual.module.scss";

/** Small, distinct illustrative composition for each service (used in the bento grid and service heroes). */
export default function ServiceVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "exclusive-inbound-leads":
      return (
        <div className={styles.inbox} aria-hidden="true">
          {[
            ["New lead · Refinance", "now", true],
            ["New lead · Purchase", "2m", false],
            ["New lead · Home equity", "6m", false],
          ].map(([t, time, fresh]) => (
            <div key={t as string} className={`${styles.inboxRow} ${fresh ? styles.fresh : ""}`}>
              <span className={styles.dot} />
              <span className={styles.inboxText}>{t}</span>
              <span className={styles.badge}>Exclusive</span>
              <span className={styles.time}>{time}</span>
            </div>
          ))}
        </div>
      );
    case "live-call-transfers":
      return (
        <div className={styles.call} aria-hidden="true">
          <div className={styles.callHead}>
            <span className={styles.callIcon}>
              <PhoneCall size={16} />
            </span>
            <div>
              <strong>Warm transfer</strong>
              <small>Agent → Your closer · 02:14</small>
            </div>
          </div>
          <div className={styles.wave}>
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i} style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 70}%` }} />
            ))}
          </div>
        </div>
      );
    case "appointment-setting":
      return (
        <div className={styles.cal} aria-hidden="true">
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
            <div key={d} className={styles.calCol}>
              <small>{d}</small>
              {[0, 1, 2].map((s) => {
                const booked = (i + s) % 3 === 0;
                return <span key={s} className={booked ? styles.booked : styles.slot}>{booked ? <Check size={11} /> : null}</span>;
              })}
            </div>
          ))}
        </div>
      );
    case "b2b-outbound-prospecting":
      return (
        <div className={styles.seq} aria-hidden="true">
          {[
            [Mail, "Day 1 · Personalised email"],
            [PhoneCall, "Day 3 · Call + voicemail"],
            [MessageSquare, "Day 5 · Social touch"],
            [Check, "Day 6 · Meeting accepted"],
          ].map(([Ic, label], i) => {
            const I = Ic as typeof Mail;
            return (
              <div key={label as string} className={`${styles.seqRow} ${i === 3 ? styles.seqWin : ""}`}>
                <span>
                  <I size={13} />
                </span>
                {label as string}
              </div>
            );
          })}
        </div>
      );
    default:
      return (
        <div className={styles.revive} aria-hidden="true">
          <svg viewBox="0 0 200 80" preserveAspectRatio="none">
            <path d="M0 20 C 40 30, 60 60, 100 66 S 160 30, 200 12" className={styles.reviveLine} />
            <path d="M0 20 C 40 30, 60 60, 100 66" className={styles.reviveFaint} />
          </svg>
          <div className={styles.reviveLabels}>
            <span>Gone quiet</span>
            <span className={styles.reviveUp}>Re-engaged</span>
          </div>
        </div>
      );
  }
}
