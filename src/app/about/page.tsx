import { Eye, Target, Handshake, Scale, Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import styles from "./About.module.scss";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${site.name} is a lead generation partner built on transparency: exclusive, consent-based leads, written qualification criteria and reporting on every outcome.`,
  path: "/about",
});

const principles = [
  { icon: Eye, title: "Show the work", text: "Sources, consent records and criteria are visible to clients. If we can't show it, we don't sell it." },
  { icon: Target, title: "Measure what matters", text: "We optimise for qualified opportunities and closed deals, not clicks or form fills." },
  { icon: Scale, title: "Compliance by design", text: "Consent, suppression and data-care rules are built into campaigns from the first draft." },
  { icon: Handshake, title: "Earn the renewal", text: "Small pilots, clear terms and no lock-in. We keep clients by performing." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About us"
        title={
          <>
            We believe a lead should be a <em className="serif">promise</em>, not a gamble.
          </>
        }
        intro={`${site.name} exists because buying leads too often means paying for recycled data, unclear sources and arguments over quality. We built a partner model around the opposite.`}
      />

      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <Reveal>
                <div className={styles.statement}>
                  <p className={styles.quote}>
                    “The goal is simple: every lead we deliver should be one your best salesperson is glad to call.”
                  </p>
                  <p className={styles.attr}>Our operating standard</p>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-6">
              <SectionHeading eyebrow="Our story" title="Built for sales teams, by people who've sat on both sides" />
              <Reveal delay={0.1}>
                {/* Replace with your company's real story, founding year and team background. */}
                <p className="text-muted-q mt-3">
                  [Add your company story here: when and why the company was founded, the markets you serve, and the
                  experience of the leadership team.]
                </p>
                <p className="text-muted-q">
                  We work as an extension of our clients&apos; sales teams: campaigns, qualification and delivery are
                  designed around how each team sells, and judged on what happens after the lead arrives.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <SectionHeading align="center" eyebrow="Principles" title="How we work" />
          <div className="row g-4 mt-4">
            {principles.map((p, i) => (
              <div key={p.title} className="col-md-6 col-lg-3">
                <Reveal delay={i * 0.06} className="h-100">
                  <div className={styles.principle}>
                    <span>
                      <p.icon size={20} aria-hidden="true" />
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <SectionHeading eyebrow="Get in touch" title="Talk to the people who'll run your program" />
              <Reveal delay={0.1}>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <ButtonLink href="/contact">Contact us</ButtonLink>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-6">
              <Reveal delay={0.1}>
                <ul className={styles.contact}>
                  <li>
                    <Mail size={18} aria-hidden="true" />
                    <span>Email</span>
                    <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                  </li>
                  <li>
                    <Phone size={18} aria-hidden="true" />
                    <span>Phone</span>
                    <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
                  </li>
                  <li>
                    <MapPin size={18} aria-hidden="true" />
                    <span>Office</span>
                    <strong>{site.contact.address}</strong>
                  </li>
                  <li>
                    <Clock size={18} aria-hidden="true" />
                    <span>Hours</span>
                    <strong>{site.contact.hours}</strong>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
