import { LayoutGrid, Inbox, BarChart3, Settings, Download } from "lucide-react";
import styles from "./Dashboard.module.scss";

/** Static, illustrative client reporting dashboard. All numbers are sample data. */
const kpis = [
  { label: "Qualified leads", value: "1,284", delta: "+12.4%" },
  { label: "Contact rate", value: "71%", delta: "+4.1 pts" },
  { label: "Cost / qualified opp.", value: "$48.20", delta: "−9.6%" },
  { label: "Replacement credits", value: "2.1%", delta: "of delivered", neutral: true },
];

const weeks = [42, 55, 48, 61, 58, 70, 66, 78, 74, 86, 82, 94];
const sources = [
  { name: "Search · Purchase intent", leads: 512, rate: 78, share: 92 },
  { name: "Social · Lookalike homeowners", leads: 341, rate: 69, share: 64 },
  { name: "Calls · Inbound qualification", leads: 268, rate: 84, share: 50 },
  { name: "Content · Rate guides", leads: 163, rate: 61, share: 30 },
];

export default function Dashboard() {
  const max = Math.max(...weeks);
  const points = weeks.map((v, i) => `${(i / (weeks.length - 1)) * 100},${100 - (v / max) * 88}`).join(" ");

  return (
    <figure className={styles.frame} aria-label="Illustrative client reporting dashboard">
      <div className={styles.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <p>app.qualient.example / reporting</p>
      </div>
      <div className={styles.body}>
        <aside className={styles.side} aria-hidden="true">
          <div className={styles.sideIcon} data-active>
            <LayoutGrid size={17} />
          </div>
          <div className={styles.sideIcon}>
            <Inbox size={17} />
          </div>
          <div className={styles.sideIcon}>
            <BarChart3 size={17} />
          </div>
          <div className={styles.sideIcon}>
            <Settings size={17} />
          </div>
        </aside>

        <div className={styles.main}>
          <div className={styles.top}>
            <div>
              <p className={styles.kicker}>Program overview</p>
              <p className={styles.title}>Purchase mortgage · Georgia</p>
            </div>
            <div className={styles.tools}>
              <span className={styles.pill}>Last 90 days</span>
              <span className={styles.pillDark}>
                <Download size={13} /> Export
              </span>
            </div>
          </div>

          <div className={styles.kpis}>
            {kpis.map((k) => (
              <div key={k.label} className={styles.kpi}>
                <p className={styles.kLabel}>{k.label}</p>
                <p className={styles.kValue}>{k.value}</p>
                <p className={k.neutral ? styles.kNeutral : styles.kDelta}>{k.delta}</p>
              </div>
            ))}
          </div>

          <div className={styles.grid}>
            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <p>Qualified opportunities / week</p>
                <span className={styles.legend}>
                  <i /> Qualified
                </span>
              </div>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.chart} aria-hidden="true">
                <defs>
                  <linearGradient id="dashFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#2450E6" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2450E6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[25, 50, 75].map((y) => (
                  <line key={y} x1="0" x2="100" y1={y} y2={y} className={styles.gridLine} />
                ))}
                <polygon points={`0,100 ${points} 100,100`} fill="url(#dashFill)" />
                <polyline points={points} className={styles.line} />
              </svg>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelHead}>
                <p>By source</p>
                <p className={styles.muted}>Contact rate</p>
              </div>
              <ul className={styles.sources}>
                {sources.map((s) => (
                  <li key={s.name}>
                    <div className={styles.srcRow}>
                      <span>{s.name}</span>
                      <strong>{s.rate}%</strong>
                    </div>
                    <div className={styles.track}>
                      <span style={{ width: `${s.share}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption className={styles.caption}>Illustrative dashboard. Figures are sample data, not results.</figcaption>
    </figure>
  );
}
