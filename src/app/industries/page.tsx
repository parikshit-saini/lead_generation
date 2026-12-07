import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { Icon } from "@/lib/icons";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";
import styles from "./Industries.module.scss";

export const metadata = pageMetadata({
  title: "Industries We Generate Leads For",
  description:
    "Lead generation programs for mortgage, insurance, real estate, home services, solar and B2B technology, each with industry-specific qualification criteria.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industries"
        title={
          <>
            Different markets. <em className="serif">One standard</em> of quality.
          </>
        }
        intro="Intent looks different in mortgage than in solar or SaaS. We start every program from how your buyers actually decide, and the rules your industry has to follow."
        actions={<ButtonLink href="/contact?intent=call">Discuss your market</ButtonLink>}
      />
      <section className="section">
        <div className="container">
          <div className={styles.list}>
            {industries.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 2) * 0.05}>
                <Link href={`/industries/${ind.slug}`} className={styles.item}>
                  <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={styles.icon}>
                    <Icon name={ind.icon} size={22} />
                  </span>
                  <span className={styles.main}>
                    <span className={styles.name}>{ind.name}</span>
                    <span className={styles.head}>{ind.headline}</span>
                  </span>
                  <span className={styles.types}>
                    {ind.leadTypes.slice(0, 3).map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </span>
                  <ArrowUpRight className={styles.arrow} size={22} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-5">
            <p className="text-muted-q">
              Working in another sector? We build custom qualification programs for most B2C and B2B markets.{" "}
              <Link href="/contact" className="text-link">
                Tell us about yours
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
