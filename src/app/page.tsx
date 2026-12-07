import Link from "next/link";
import {
  ArrowUpRight, ShieldCheck, RefreshCw, Lock, X, Check, Fingerprint, FileCheck2, Scale, Database, Sparkles,
} from "lucide-react";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import HeroVisual from "@/components/visuals/HeroVisual";
import QualificationExplorer from "@/components/visuals/QualificationExplorer";
import Dashboard from "@/components/visuals/Dashboard";
import ServiceVisual from "@/components/visuals/ServiceVisual";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import EngagementModels from "@/components/sections/EngagementModels";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import CtaBand from "@/components/sections/CtaBand";
import { Icon } from "@/lib/icons";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { homeFaqs } from "@/content/common";
import { site } from "@/content/site";
import styles from "./Home.module.scss";

export default function HomePage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className={styles.hero}>
        <div className={`${styles.heroBg} grid-backdrop`} aria-hidden="true" />
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="hero-in">
                <p className={styles.pill}>
                  <Sparkles size={14} aria-hidden="true" /> Exclusive · Verified · Consent-based
                </p>
                <h1 className="display-1 mb-4">
                  Qualified <em className="serif">conversations</em>, not contact lists.
                </h1>
                <p className="lead-text mb-0" style={{ maxWidth: 540 }}>
                  {site.name} finds people who are actively looking for what you sell, confirms they fit your criteria,
                  and puts them in front of your sales team in real time, as leads, live calls or booked meetings.
                </p>
                <div className="d-flex flex-wrap gap-3 mt-4 pt-2">
                  <ButtonLink href="/contact?intent=sample">Get a lead sample</ButtonLink>
                  <ButtonLink href="/how-it-works" variant="secondary" arrow={false}>
                    See how it works
                  </ButtonLink>
                </div>
                <ul className={styles.assurances}>
                  <li>
                    <ShieldCheck size={16} aria-hidden="true" /> Never resold
                  </li>
                  <li>
                    <Lock size={16} aria-hidden="true" /> Consent on every record
                  </li>
                  <li>
                    <RefreshCw size={16} aria-hidden="true" /> Replacement policy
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
            <p className={styles.stripLabel}>Programs built for</p>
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

      {/* ───────────── Reframe ───────────── */}
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <SectionHeading
                eyebrow="Why it's different"
                title={
                  <>
                    Most vendors sell data. We deliver <em className="serif">opportunities.</em>
                  </>
                }
                intro="A name and a phone number is not a lead. A lead is a person who asked to hear from you, can be reached, fits who you serve and has a reason to act soon. That is the only thing we bill for."
              />
            </div>
            <div className="col-lg-7">
              <Reveal delay={0.1}>
                <div className={styles.compare}>
                  <div className={styles.compareCol}>
                    <p className={styles.compareHead}>Typical lead list</p>
                    <ul>
                      {[
                        "Sold to 3–6 competing buyers",
                        "Unknown source and consent",
                        "Unverified numbers and emails",
                        "No context beyond a name",
                        "Delivered in batches, hours later",
                      ].map((t) => (
                        <li key={t}>
                          <X size={15} aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`${styles.compareCol} ${styles.compareWin}`}>
                    <p className={styles.compareHead}>A {site.name} opportunity</p>
                    <ul>
                      {[
                        "Exclusive to your team",
                        "Consent text, timestamp and source stored",
                        "Phone and email verified before delivery",
                        "Need, timeline and budget captured",
                        "In your CRM seconds after qualifying",
                      ].map((t) => (
                        <li key={t}>
                          <Check size={15} aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Services bento ───────────── */}
      <section className="section bg-soft" aria-labelledby="services-title">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
            <SectionHeading
              eyebrow="Services"
              title={<span id="services-title">Five ways to fill your pipeline</span>}
              intro="Choose the hand-off that fits your sales team: a lead in the CRM, a live call, or a meeting on the calendar."
            />
            <Reveal>
              <Link href="/services" className="text-link">
                Compare all services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <div className={styles.bento}>
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} className={`${styles.tile} ${styles[`tile${i}`]}`}>
                <Link href={`/services/${s.slug}`} className={styles.tileLink}>
                  <div className={styles.tileVisual}>
                    <ServiceVisual slug={s.slug} />
                  </div>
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
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Qualification ───────────── */}
      <section className="section" aria-labelledby="qual-title">
        <div className="container">
          <div className="row mb-5 g-4 align-items-end">
            <div className="col-lg-7">
              <SectionHeading
                eyebrow="Lead quality"
                title={<span id="qual-title">Five gates between a click and your sales team</span>}
              />
            </div>
            <div className="col-lg-5">
              <Reveal>
                <p className="lead-text mb-0">
                  Every lead passes the same written checks, agreed with you before launch. Explore each gate to see what
                  gets checked and why.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal>
            <div className={styles.qualWrap}>
              <QualificationExplorer />
            </div>
          </Reveal>
          <Reveal className="mt-4 text-center">
            <Link href="/lead-quality" className="text-link">
              Read our lead quality & compliance standards <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Transparency ───────────── */}
      <section className={`section ${styles.transparency}`} aria-labelledby="report-title">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5 col-xl-4">
              <SectionHeading
                eyebrow="Transparency"
                title={<span id="report-title">See where every lead came from, and what it became.</span>}
              />
              <Reveal delay={0.1}>
                <ul className={styles.ticks}>
                  <li>
                    <strong>Source-level reporting.</strong> Campaign, channel and landing page on every record.
                  </li>
                  <li>
                    <strong>Cost per qualified opportunity.</strong> Not cost per click, not cost per form.
                  </li>
                  <li>
                    <strong>Outcome feedback loop.</strong> Tag outcomes in your CRM; we optimise toward closed deals.
                  </li>
                </ul>
              </Reveal>
            </div>
            <div className="col-lg-7 col-xl-8">
              <Reveal delay={0.15}>
                <Dashboard />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Industries ───────────── */}
      <section className="section bg-soft" aria-labelledby="ind-title">
        <div className="container">
          <SectionHeading
            eyebrow="Industries"
            title={<span id="ind-title">Qualification built around how your industry buys</span>}
            intro="Every market has different signals of intent and different rules. Our criteria, scripts and compliance checks start from yours."
          />
          <div className="row g-3 mt-4">
            {industries.map((ind, i) => (
              <div key={ind.slug} className="col-md-6 col-lg-4">
                <Reveal delay={(i % 3) * 0.06} className="h-100">
                  <Link href={`/industries/${ind.slug}`} className={styles.ind}>
                    <div className={styles.indTop}>
                      <span className={styles.indIcon}>
                        <Icon name={ind.icon} size={20} />
                      </span>
                      <ArrowUpRight size={18} className={styles.indArrow} aria-hidden="true" />
                    </div>
                    <h3>{ind.name}</h3>
                    <p>{ind.headline}</p>
                    <ul>
                      {ind.leadTypes.slice(0, 4).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Compliance ───────────── */}
      <section className="section" aria-labelledby="comp-title">
        <div className="container">
          <Reveal>
            <div className={styles.navy}>
              <div className={styles.navyGrid} aria-hidden="true" />
              <div className="row g-5 align-items-center position-relative">
                <div className="col-lg-6">
                  <p className="eyebrow" style={{ color: "#8fb0ff" }}>
                    Consent-first
                  </p>
                  <h2 id="comp-title" className={styles.navyTitle}>
                    Leads you can call with confidence.
                  </h2>
                  <p className={styles.navyText}>
                    Regulated industries need more than a promise. Every record carries a verifiable trail of how, when
                    and where consent was given, so your compliance team can say yes quickly.
                  </p>
                  <div className={styles.navyGridItems}>
                    {[
                      [Fingerprint, "Consent capture", "Clear opt-in language naming your business."],
                      [FileCheck2, "Audit trail", "Timestamp, IP and page snapshot stored per lead."],
                      [Scale, "Market rules", "Do-not-call scrubbing and regional rules applied."],
                      [Database, "Data care", "Encrypted delivery, minimal retention, no resale."],
                    ].map(([I, t, d]) => {
                      const Ic = I as typeof Fingerprint;
                      return (
                        <div key={t as string}>
                          <Ic size={20} aria-hidden="true" />
                          <h3>{t as string}</h3>
                          <p>{d as string}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className={styles.cert}>
                    <div className={styles.certHead}>
                      <ShieldCheck size={18} aria-hidden="true" />
                      <span>Consent record</span>
                      <span className={styles.certOk}>Verified</span>
                    </div>
                    <dl>
                      {[
                        ["Lead ID", "QL-48213-ATL"],
                        ["Captured", "2026-03-14 14:02:11 UTC"],
                        ["IP address", "203.0.113.•••"],
                        ["Page", "/get-a-rate-review"],
                        ["Seller named", "Your company name"],
                        ["DNC check", "Passed"],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className={styles.certQuote}>
                      “By submitting, I agree to be contacted by <u>Your company</u> by phone, SMS and email about my
                      enquiry…”
                    </p>
                    <p className={styles.certNote}>Illustrative record</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Process ───────────── */}
      <section className="section pt-0" aria-labelledby="process-title">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-end gap-4 mb-5">
            <SectionHeading
              eyebrow="How it works"
              title={<span id="process-title">From first call to steady pipeline</span>}
            />
            <Reveal>
              <Link href="/how-it-works" className="text-link">
                The full onboarding process <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* ───────────── Engagement models ───────────── */}
      <section className="section bg-soft" aria-labelledby="pricing-title">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Engagement models"
            title={<span id="pricing-title">Pay for outcomes, in the model that suits you</span>}
            intro="Pricing is quoted per campaign once we understand your criteria, with every cost itemised in a written proposal."
          />
          <div className="mt-5">
            <EngagementModels />
          </div>
        </div>
      </section>

      <Testimonials />

      {/* ───────────── FAQ ───────────── */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Questions buyers ask us first</span>} />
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
