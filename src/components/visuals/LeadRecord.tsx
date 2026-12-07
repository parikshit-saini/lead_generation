import { FileCheck2, Lock } from "lucide-react";
import styles from "./LeadRecord.module.scss";

type Props = {
  title?: string;
  fields: string[];
};

/**
 * Shows exactly which fields a buyer receives on every lead.
 * Values are deliberately redacted — this documents structure, not real people.
 */
export default function LeadRecord({ title = "What every lead includes", fields }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={styles.icon}>
          <FileCheck2 size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={styles.title}>{title}</p>
          <p className={styles.sub}>Sample record structure · values redacted</p>
        </div>
      </div>
      <dl className={styles.list}>
        {fields.map((f, i) => (
          <div key={f} className={styles.row}>
            <dt>{f}</dt>
            <dd aria-label="redacted value">
              <span style={{ width: `${48 + ((i * 37) % 40)}%` }} />
            </dd>
          </div>
        ))}
      </dl>
      <p className={styles.foot}>
        <Lock size={13} aria-hidden="true" /> Delivered over encrypted channels to your CRM, inbox or dashboard
      </p>
    </div>
  );
}
