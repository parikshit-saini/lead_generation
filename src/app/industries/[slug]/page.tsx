import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import LeadRecord from "@/components/visuals/LeadRecord";
import { Icon } from "@/lib/icons";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import inner from "@/components/sections/Inner.module.scss";
import styles from "./Industry.module.scss";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({ title: `${ind.name} Lead Generation`, description: ind.metaDescription, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const recommended = ind.services.map(getService).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: ind.name, href: `/industries/${ind.slug}` },
        ]}
        eyebrow={`${ind.name} lead generation`}
        title={ind.headline}
        intro={ind.intro}
        actions={
          <>
            <ButtonLink href={`/contact?intent=sample&industry=${encodeURIComponent(ind.name)}`}>
              Get a {ind.name.split(" ")[0].toLowerCase()} lead sample
            </ButtonLink>
            <ButtonLink href="/contact?intent=call" variant="secondary" arrow={false}>
              Talk to a specialist
            </ButtonLink>
          </>
        }
        aside={
          <div className={styles.typesCard}>
            <div className={styles.typesHead}>
              <span>
                <Icon name={ind.icon} size={20} />
              </span>
              <p>Lead types we qualify</p>
            </div>
            <ul>
              {ind.leadTypes.map((t) => (
                <li key={t}>
                  <Check size={15} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What we solve" title={`The ${ind.name.toLowerCase()} lead problems we hear most`} />
          <div className="row g-4 mt-4">
            {ind.challenges.map((c, i) => (
              <div key={c.title} className="col-md-4">
                <Reveal delay={i * 0.08} className="h-100">
                  <div className={inner.challenge}>
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <SectionHeading
                eyebrow="Qualification criteria"
                title="What we confirm before a lead reaches you"
                intro="These are starting points. Every criterion, threshold and exclusion is agreed with you in writing before launch."
              />
              <Reveal delay={0.1}>
                <ul className={`${inner.chips} mt-4`}>
                  {ind.criteria.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <Reveal delay={0.15}>
                <LeadRecord title={`${ind.name} lead record`} fields={[...ind.criteria, "Consent text & timestamp", "Source & campaign"]} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Recommended services" title={`How ${ind.name.toLowerCase()} teams work with us`} />
          <div className="row g-3 mt-4">
            {recommended.map((s, i) => (
              <div key={s.slug} className="col-md-4">
                <Reveal delay={i * 0.06} className="h-100">
                  <Link href={`/services/${s.slug}`} className={inner.linkCard}>
                    <span className={inner.linkIcon}>
                      <Icon name={s.icon} size={19} />
                    </span>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    <span className="text-link mt-auto">
                      Learn more <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <SectionHeading eyebrow="Getting started" title="Live in weeks, not quarters" />
          <div className="mt-5">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <CtaBand title={`Let's define what a great ${ind.name.toLowerCase()} lead looks like for you.`} />
    </>
  );
}
