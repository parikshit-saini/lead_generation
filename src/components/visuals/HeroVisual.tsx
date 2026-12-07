"use client";

import { motion } from "framer-motion";
import { BadgeCheck, CircleCheck, Zap, ShieldCheck } from "lucide-react";
import styles from "./HeroVisual.module.scss";

const checks = [
  { label: "Consent captured", value: "Stored · 14:02:11" },
  { label: "Phone verified", value: "Mobile · active" },
  { label: "In service area", value: "ZIP 30309 ✓" },
  { label: "Timeline", value: "Within 30 days" },
  { label: "Budget range", value: "$350k – $420k" },
];

/** Illustrative lead record composition for the home hero. */
export default function HeroVisual() {
  const fade = (delay: number, y = 14) => ({
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className={styles.stage} aria-label="Illustration of a qualified lead record" role="img">
      <div className={styles.glow} aria-hidden="true" />

      <motion.div className={styles.record} {...fade(0.15, 24)}>
        <div className={styles.recordHead}>
          <div className={styles.avatar}>JM</div>
          <div>
            <p className={styles.name}>Jordan M.</p>
            <p className={styles.meta}>Purchase mortgage · Atlanta, GA</p>
          </div>
          <span className="chip chip--success ms-auto">
            <BadgeCheck size={14} /> Qualified
          </span>
        </div>

        <ul className={styles.checks}>
          {checks.map((c, i) => (
            <motion.li key={c.label} {...fade(0.45 + i * 0.09, 6)}>
              <CircleCheck size={16} className={styles.tick} />
              <span>{c.label}</span>
              <span className={styles.val}>{c.value}</span>
            </motion.li>
          ))}
        </ul>

        <div className={styles.recordFoot}>
          <span>
            <ShieldCheck size={14} /> Exclusive to your team
          </span>
          <span>Source: Search · Campaign 12</span>
        </div>
      </motion.div>

      <motion.div className={`${styles.float} ${styles.score}`} {...fade(0.9)}>
        <svg viewBox="0 0 44 44" className={styles.ring} aria-hidden="true">
          <circle cx="22" cy="22" r="18" className={styles.ringBg} />
          <motion.circle
            cx="22"
            cy="22"
            r="18"
            className={styles.ringFg}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.92 }}
            transition={{ duration: 1.4, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div>
          <p className={styles.floatLabel}>Fit score</p>
          <p className={styles.floatValue}>92 / 100</p>
        </div>
      </motion.div>

      <motion.div className={`${styles.float} ${styles.toast}`} {...fade(1.2)}>
        <span className={styles.bolt}>
          <Zap size={15} />
        </span>
        <div>
          <p className={styles.floatValue}>Delivered to CRM</p>
          <p className={styles.floatLabel}>Routed to Priya S. · 38 sec</p>
        </div>
      </motion.div>

      <motion.div className={`${styles.float} ${styles.chart}`} {...fade(1.05)}>
        <p className={styles.floatLabel}>Qualified this week</p>
        <div className={styles.bars} aria-hidden="true">
          {[38, 52, 46, 64, 58, 76, 88].map((h, i) => (
            <motion.span
              key={i}
              style={{ height: `${h}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.7, delay: 1.2 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </div>
      </motion.div>

      <p className={styles.note}>Illustrative example</p>
    </div>
  );
}
