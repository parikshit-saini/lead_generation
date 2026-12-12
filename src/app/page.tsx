import Link from "next/link";
import { ArrowUpRight, Target, Headset, SlidersHorizontal, Check, Compass } from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import HeroVisual from "@/components/visuals/HeroVisual";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import CtaBand from "@/components/sections/CtaBand";
import { Icon } from "@/lib/icons";
import { getService, services } from "@/content/services";
import { getIndustry, industries } from "@/content/industries";
import { homeFaqs } from "@/content/common";
import { site } from "@/content/site";
import styles from "./Home.module.scss";

const featuredIndustries = [
  { slug: "mortgage", label: "Mortgage lead generation", listLabel: "Our mortgage lead generation services include:", link: "Explore mortgage leads" },
  { slug: "real-estate", label: "Real estate lead generation", listLabel: "Our real estate lead generation services include:", link: "Explore real estate leads" },
  { slug: "insurance", label: "Insurance lead generation", listLabel: "Our insurance lead generation services include:", link: "Explore insurance leads" },
];

const whyChoose = [
  "Targeted campaigns built around your ideal customer.",
  "Customized qualification criteria.",
  "Clear lead delivery and communication processes.",
  "Flexible campaign models and budgets.",
  "Dedicated account support.",
  "Performance tracking and continuous optimization.",
];

export default function HomePage() {
  const digital = getService("digital-marketing");
  const additional = services.filter((s) => s.slug !== "digital-marketing");

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className={styles.hero}>
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-in">
                <h1 className="display-1 mb-4">
                  Quality Leads. Real Conversations. <em className="serif">More Business.</em>
                </h1>
                <p className="lead-text mb-3" style={{ maxWidth: 560 }}>
                  Turn prospects into customers with targeted, verified and exclusive leads for mortgage, real estate,
                  insurance and growing businesses.
                </p>
                <p className="text-muted-q mb-0" style={{ maxWidth: 540 }}>
                  We help businesses connect with people actively looking for their services through strategic lead
                  generation, prospect qualification and appointment setting.
                </p>
                <div className="d-flex flex-wrap gap-3 mt-4 pt-2">
                  <ButtonLink href="/contact?intent=quote">Get a Free Quote</ButtonLink>
                  <ButtonLink href="/services" variant="secondary" arrow={false}>
                    Explore Our Services
                  </ButtonLink>
                </div>
                <ul className={styles.assurances}>
                  <li>
                    <Target size={16} aria-hidden="true" /> Targeted Prospects
                  </li>
                  <li>
                    <Headset size={16} aria-hidden="true" /> Dedicated Support
                  </li>
                  <li>
                    <SlidersHorizontal size={16} aria-hidden="true" /> Flexible Campaigns
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Industry strip ───────────── */}
      <section className={styles.strip} aria-label="Industries we serve">
        <div className="container">
          <div className={styles.stripInner}>
            <p className={styles.stripLabel}>Lead generation for</p>
            <ul className={styles.stripList}>
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`}>
                    <Icon name={i.icon} size={17} /> {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── About ───────────── */}
      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-7">
              <SectionHeading
                eyebrow="About us"
                title={<span id="about-title">Your Trusted Partner for Smarter Lead Generation</span>}
              />
              <Reveal delay={0.1}>
                <p className="lead-text mt-3">
                  At {site.name}, we believe successful business growth starts with connecting with the right people.
                </p>
                <p className="text-muted-q">
                  We provide customized lead generation solutions that help mortgage professionals, real estate agents,
                  insurance providers and businesses build stronger sales pipelines.
                </p>
                <p className="text-muted-q mb-0">
                  From identifying potential customers to qualifying prospects and arranging appointments, our focus is on
                  delivering meaningful opportunities that support your business goals.
                </p>
              </Reveal>
            </div>
            <div className="col-lg-5">
              <Reveal delay={0.15}>
                <div className={styles.mission}>
                  <span className={styles.missionIcon}>
                    <Compass size={22} aria-hidden="true" />
                  </span>
                  <p className={styles.missionLabel}>Our Mission</p>
                  <p className={styles.missionText}>
                    Help businesses spend less time searching for prospects and more time building valuable customer
                    relationships.
                  </p>
                  <Link href="/about" className="text-link">
                    More about us <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Industry lead generation ───────────── */}
      <section className="section bg-soft" aria-labelledby="ind-title">
        <div className="container">
          <SectionHeading
            eyebrow="Lead generation"
            title={<span id="ind-title">Lead generation built around your industry</span>}
          />
          <div className="row g-4 mt-4">
            {featuredIndustries.map((f, i) => {
              const ind = getIndustry(f.slug);
              if (!ind) return null;
              return (
                <div key={f.slug} className="col-lg-4">
                  <Reveal delay={i * 0.06} className="h-100">
                    <article className={styles.leadCard}>
                      <span className={styles.indIcon}>
                        <Icon name={ind.icon} size={20} />
                      </span>
                      <p className={styles.leadEyebrow}>{f.label}</p>
                      <h3>{ind.headline.replace(/\.$/, "")}</h3>
                      <p className={styles.leadIntro}>{ind.intro}</p>
                      <p className={styles.leadListLabel}>{f.listLabel}</p>
                      <ul className={styles.checks}>
                        {ind.leadTypes.map((t) => (
                          <li key={t}>
                            <Check size={15} aria-hidden="true" /> {t}
                          </li>
                        ))}
                      </ul>
                      <Link href={`/industries/${ind.slug}`} className="text-link mt-auto">
                        {f.link} <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────── Digital marketing ───────────── */}
      {digital && (
        <section className="section" aria-labelledby="dm-title">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-5">
                <SectionHeading
                  eyebrow="Digital marketing"
                  title={<span id="dm-title">Turn Your Online Presence Into a Lead Generation Channel</span>}
                  intro="Build visibility, attract the right audience and generate more business opportunities."
                />
                <Reveal delay={0.1} className="mt-4">
                  <Link href={`/services/${digital.slug}`} className="text-link">
                    Explore digital marketing <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </Reveal>
              </div>
              <div className="col-lg-7">
                <Reveal delay={0.1}>
                  <p className={styles.leadListLabel}>Our digital marketing services include:</p>
                  <ul className={styles.dmGrid}>
                    {digital.deliverables.map((d) => (
                      <li key={d.title}>
                        <Check size={16} aria-hidden="true" />
                        <span>{d.title}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Additional services ───────────── */}
      <section className="section bg-soft" aria-labelledby="services-title">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
            <SectionHeading
              eyebrow="Additional services"
              title={<span id="services-title">More Than Lead Generation. Complete Sales Support.</span>}
            />
            <Reveal>
              <Link href="/services" className="text-link">
                All services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className="row g-3">
            {additional.map((s, i) => (
              <div key={s.slug} className="col-md-6 col-lg-3">
                <Reveal delay={i * 0.06} className="h-100">
                  <Link href={`/services/${s.slug}`} className={styles.tileLink}>
                    <div className={styles.tileBody}>
                      <span className={styles.tileIcon}>
                        <Icon name={s.icon} size={18} />
                      </span>
                      <h3>{s.name}</h3>
                      <p>{s.short}</p>
                      <span className={styles.tileMore}>
                        Learn more <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Why choose ───────────── */}
      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow={`Why choose ${site.name}?`}
            title={<span id="why-title">Your Growth Is Our Priority</span>}
          />
          <div className="row g-3 mt-4">
            {whyChoose.map((t, i) => (
              <div key={t} className="col-md-6 col-lg-4">
                <Reveal delay={(i % 3) * 0.06} className="h-100">
                  <div className={styles.why}>
                    <span>
                      <Check size={16} aria-hidden="true" />
                    </span>
                    <p>{t}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
          <Reveal className="mt-5">
            <p className={styles.whyClose}>
              We focus on building a consistent flow of relevant business opportunities, not simply delivering lists of
              names.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section className="section bg-soft" aria-labelledby="process-title">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
            <SectionHeading
              eyebrow="How it works"
              title={<span id="process-title">A Simple Process. A Smarter Sales Pipeline.</span>}
            />
            <Reveal>
              <Link href="/how-it-works" className="text-link">
                See the full process <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <Testimonials />

      {/* ───────────── FAQ ───────────── */}
      <section className="section bg-soft" aria-labelledby="faq-title">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Frequently Asked Questions</span>} />
              <Reveal delay={0.1}>
                <p className="text-muted-q mt-3">
                  Something else on your mind?{" "}
                  <Link href="/contact" className="text-link">
                    Ask us directly
                  </Link>
                </p>
              </Reveal>
            </div>
            <div className="col-lg-8">
              <Faq items={homeFaqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
