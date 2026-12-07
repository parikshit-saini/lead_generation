import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import ServiceVisual from "@/components/visuals/ServiceVisual";
import { Icon } from "@/lib/icons";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import inner from "@/components/sections/Inner.module.scss";
import styles from "./Services.module.scss";

export const metadata = pageMetadata({
  title: "Lead Generation Services",
  description:
    "Exclusive inbound leads, live call transfers, appointment setting, B2B outbound prospecting and lead reactivation. Compare which model fits your sales team.",
  path: "/services",
});

const matrix: Record<string, { handoff: string; when: string }> = {
  "exclusive-inbound-leads": { handoff: "Lead record in your CRM", when: "You have reps ready to call fast" },
  "live-call-transfers": { handoff: "Live phone conversation", when: "Speed-to-lead decides the deal" },
  "appointment-setting": { handoff: "Meeting on the calendar", when: "Reps' time is your scarcest resource" },
  "b2b-outbound-prospecting": { handoff: "Qualified reply or meeting", when: "Your buyers aren't searching yet" },
  "lead-nurture-reactivation": { handoff: "Re-engaged prospect", when: "Your CRM holds unworked leads" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        title={
          <>
            Choose how opportunities <em className="serif">arrive.</em>
          </>
        }
        intro="Every service runs on the same qualification standard. What changes is the hand-off: a verified lead, a live call, or a meeting already on the calendar."
        actions={
          <>
            <ButtonLink href="/contact?intent=call">Help me choose</ButtonLink>
            <ButtonLink href="/pricing" variant="secondary" arrow={false}>
              Pricing models
            </ButtonLink>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <div className="d-grid gap-4">
            {services.map((s, i) => (
              <Reveal key={s.slug}>
                <article className={styles.row}>
                  <div className={styles.rowVisual}>
                    <ServiceVisual slug={s.slug} />
                  </div>
                  <div className={styles.rowBody}>
                    <p className={styles.idx}>
                      <Icon name={s.icon} size={16} /> Service {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="display-3 mb-3">{s.name}</h2>
                    <p className="text-muted-q mb-4">{s.summary}</p>
                    <dl className={styles.facts}>
                      <div>
                        <dt>You receive</dt>
                        <dd>{matrix[s.slug]?.handoff}</dd>
                      </div>
                      <div>
                        <dt>Best when</dt>
                        <dd>{matrix[s.slug]?.when}</dd>
                      </div>
                    </dl>
                    <Link href={`/services/${s.slug}`} className="text-link mt-2">
                      Explore {s.name.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Side by side"
            title="Which service fits your team?"
            intro="A quick comparison. On a strategy call we'll recommend one, or a combination, based on your sales capacity and cycle."
          />
          <Reveal className={`${inner.tableWrap} mt-5`}>
            <table className={inner.table}>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">You receive</th>
                  <th scope="col">Best when</th>
                  <th scope="col">Typical pricing</th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">
                      <Link href={`/services/${s.slug}`}>{s.name}</Link>
                    </th>
                    <td>{matrix[s.slug]?.handoff}</td>
                    <td>{matrix[s.slug]?.when}</td>
                    <td>{s.pricingModel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure which service fits?" text="Tell us about your sales team and targets. We'll recommend the model most likely to produce revenue, even if it's the smaller engagement." />
    </>
  );
}
