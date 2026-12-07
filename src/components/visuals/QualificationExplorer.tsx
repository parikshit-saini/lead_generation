"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { qualificationGates } from "@/content/common";
import styles from "./QualificationExplorer.module.scss";

/**
 * Interactive five-gate qualification model. Each gate is a tab;
 * the funnel on the right shows how many raw enquiries survive to that point.
 */
const survival = [100, 81, 64, 47, 41]; // illustrative proportions only

export default function QualificationExplorer() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const gate = qualificationGates[active];

  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Qualification gates">
        {qualificationGates.map((g, i) => (
          <button
            key={g.key}
            role="tab"
            id={`gate-tab-${g.key}`}
            aria-selected={active === i}
            aria-controls={`gate-panel-${g.key}`}
            tabIndex={active === i ? 0 : -1}
            className={`${styles.tab} ${active === i ? styles.tabActive : ""} ${i < active ? styles.tabDone : ""}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                const n = (i + 1) % qualificationGates.length;
                setActive(n);
                document.getElementById(`gate-tab-${qualificationGates[n].key}`)?.focus();
              }
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                const n = (i - 1 + qualificationGates.length) % qualificationGates.length;
                setActive(n);
                document.getElementById(`gate-tab-${qualificationGates[n].key}`)?.focus();
              }
            }}
          >
            <span className={styles.num}>{i < active ? <Check size={14} /> : `0${i + 1}`}</span>
            <span className={styles.tabText}>
              <strong>{g.title}</strong>
              <small>{g.question}</small>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.panel}>
        <div className={styles.funnel} aria-hidden="true">
          {survival.map((w, i) => (
            <motion.div
              key={i}
              className={`${styles.layer} ${i <= active ? styles.layerOn : ""}`}
              animate={{ width: `${w}%` }}
              transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{qualificationGates[i].title}</span>
            </motion.div>
          ))}
          <p className={styles.funnelNote}>Illustrative: share of raw enquiries passing each gate</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={gate.key}
            role="tabpanel"
            id={`gate-panel-${gate.key}`}
            aria-labelledby={`gate-tab-${gate.key}`}
            className={styles.detail}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            <p className={styles.gateLabel}>
              Gate {active + 1} of {qualificationGates.length}
            </p>
            <h3 className={styles.gateTitle}>{gate.question}</h3>
            <p className={styles.gateText}>{gate.text}</p>
            <ul className={styles.checks}>
              {gate.checks.map((c) => (
                <li key={c}>
                  <Check size={15} aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
