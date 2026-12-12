import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { Icon } from "@/lib/icons";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import inner from "@/components/sections/Inner.module.scss";
import styles from "./Services.module.scss";

export const metadata = pageMetadata({
  title: "Lead Generation Services",
  description:
    "Digital marketing, appointment setting, B2B lead generation, lead nurturing and CRM management. More than lead generation: complete sales support.",
  path: "/services",
});

const matrix: Record<string, { handoff: string; when: string }> = {
  "digital-marketing": { handoff: "Enquiries from your own channels", when: "You want more visibility and inbound leads" },
  "appointment-setting": { handoff: "Meetings on your team's calendar", when: "Your team's time is best spent in meetings" },
  "b2b-lead-generation": { handoff: "Interested decision-makers", when: "You sell to businesses and owners" },
  "lead-nurturing": { handoff: "Re-engaged prospects", when: "You hold prospects that were never followed up" },
  "crm-management": { handoff: "An organized, up-to-date pipeline", when: "Your CRM is cluttered or out of date" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        title={
          <>
            More than lead generation. <em className="serif">Complete</em> sales support.
          </>
        }
        intro="Alongside lead generation for mortgage, real estate and insurance, we help you attract, contact, follow up and manage prospects through your whole pipeline."
        actions={
          <>
            <ButtonLink href="/contact?intent=quote">Get a Free Quote</ButtonLink>
            <ButtonLink href="/contact?intent=call" variant="secondary" arrow={false}>
              Talk to Our Team
            </ButtonLink>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {services.map((s, i) => (
              <Reveal key={s.slug} className="h-100">
                <article className={styles.row}>
                  <div className={styles.rowBody}>
                    <p className={styles.idx}>
                      <Icon name={s.icon} size={16} /> Service {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="display-3 mb-3">{s.name}</h2>
                    <p className="fw-semibold text-ink mb-2">{s.short}</p>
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
                    <Link href={`/services/${s.slug}`} className="text-link mt-auto">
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
            intro="A quick comparison. On a call we'll recommend one, or a combination, based on your goals."
          />
          <Reveal className={`${inner.tableWrap} mt-5`}>
            <table className={inner.table}>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">You receive</th>
                  <th scope="col">Best when</th>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Not sure which service fits?" text="Tell us about your business and goals. We'll recommend the services most likely to help you grow." />
    </>
  );
}
