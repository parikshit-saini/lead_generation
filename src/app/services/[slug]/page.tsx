import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowUpRight, Info } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import ServiceVisual from "@/components/visuals/ServiceVisual";
import LeadRecord from "@/components/visuals/LeadRecord";
import { Icon } from "@/lib/icons";
import { getService, services } from "@/content/services";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import inner from "@/components/sections/Inner.module.scss";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.name, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const relatedIndustries = industries.filter((i) => i.services.includes(service.slug));
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    serviceType: "Lead generation",
  };

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
        eyebrow={service.name}
        title={service.short}
        intro={service.summary}
        actions={
          <>
            <ButtonLink href={`/contact?intent=sample&service=${encodeURIComponent(service.name)}`}>Get a lead sample</ButtonLink>
            <ButtonLink href="/contact?intent=call" variant="secondary" arrow={false}>
              Book a strategy call
            </ButtonLink>
          </>
        }
        aside={
          <div className={inner.visualFrame}>
            <ServiceVisual slug={service.slug} />
          </div>
        }
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="What you get" title="Built into every program" />
          <Reveal className="mt-5">
            <div className={inner.featureGrid}>
              {service.deliverables.map((d, i) => (
                <div key={d.title} className={inner.feature}>
                  <span className={inner.featureNum}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <SectionHeading eyebrow="How it runs" title="From criteria to conversations" />
              <Reveal delay={0.1}>
                <ol className={`${inner.steps} mt-5`}>
                  {service.steps.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
                <div className={inner.note}>
                  <Info size={18} aria-hidden="true" />
                  <p>{service.pricingModel}</p>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className={inner.sticky}>
                <Reveal delay={0.15}>
                  <LeadRecord fields={service.fields} />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <SectionHeading eyebrow="Best for" title="Is this the right fit?" />
              <Reveal delay={0.1}>
                <ul className={`${inner.checkList} mt-4`}>
                  {service.bestFor.map((b) => (
                    <li key={b}>
                      <Check size={17} aria-hidden="true" /> {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="col-lg-7">
              <Reveal delay={0.1}>
                <p className="eyebrow">Industries using this service</p>
              </Reveal>
              <div className="row g-3">
                {relatedIndustries.map((ind) => (
                  <div key={ind.slug} className="col-sm-6">
                    <Reveal className="h-100">
                      <Link href={`/industries/${ind.slug}`} className={inner.linkCard}>
                        <span className={inner.linkIcon}>
                          <Icon name={ind.icon} size={19} />
                        </span>
                        <h3>{ind.name}</h3>
                        <p>{ind.leadTypes.slice(0, 3).join(" · ")}</p>
                        <span className="text-link mt-auto">
                          View industry <ArrowUpRight size={15} aria-hidden="true" />
                        </span>
                      </Link>
                    </Reveal>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading eyebrow="FAQ" title={`${service.name}: common questions`} />
            </div>
            <div className="col-lg-8">
              <Faq items={service.faqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <p className="eyebrow">Other services</p>
          <div className="row g-3">
            {others.map((s) => (
              <div key={s.slug} className="col-md-4">
                <Link href={`/services/${s.slug}`} className={inner.linkCard}>
                  <span className={inner.linkIcon}>
                    <Icon name={s.icon} size={19} />
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
