import { PhoneCall, MailCheck, Copy, ShieldAlert, MapPin, Bot, RefreshCw, FileWarning, Clock } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import QualificationExplorer from "@/components/visuals/QualificationExplorer";
import LeadRecord from "@/components/visuals/LeadRecord";
import { pageMetadata } from "@/lib/seo";
import styles from "./LeadQuality.module.scss";

export const metadata = pageMetadata({
  title: "Lead Quality & Compliance Standards",
  description:
    "How we verify, qualify and document every lead: consent capture, phone and email validation, fraud screening, eligibility rules and our replacement policy.",
  path: "/lead-quality",
});

const verification = [
  { icon: PhoneCall, title: "Phone validation", text: "Line type, carrier and active status checked in real time." },
  { icon: MailCheck, title: "Email verification", text: "Syntax, domain and mailbox checks; disposable addresses rejected." },
  { icon: Copy, title: "Duplicate control", text: "Matched against your recent leads and our own history." },
  { icon: Bot, title: "Bot & fraud screening", text: "Behaviour signals and form-fill patterns flag fake submissions." },
  { icon: MapPin, title: "Geo & eligibility", text: "Service area, licence state and eligibility rules enforced." },
  { icon: ShieldAlert, title: "Do-not-call scrub", text: "Suppression lists and opt-outs applied where regulations require." },
];

const replacement = [
  { icon: FileWarning, title: "What qualifies", text: "Leads that fail an agreed criterion: invalid contact details, outside your area, duplicates, or no recollection of the enquiry." },
  { icon: Clock, title: "How to flag", text: "Flag from your dashboard or CRM within the review window set in your agreement, with a short reason." },
  { icon: RefreshCw, title: "What happens", text: "We review the record and call evidence, then replace or credit eligible leads. Patterns feed back into targeting." },
];

const faqs = [
  { q: "Who writes the consent language?", a: "We draft it with your business named as the party who will make contact, and your compliance team approves it before launch." },
  { q: "Can you prove where a specific lead came from?", a: "Yes. Every record includes its source, campaign, landing page, timestamp and consent details, available on request or in your dashboard." },
  { q: "Do you ever buy or resell data?", a: "Inbound programs use only leads from campaigns run for you. Outbound B2B programs use researched business contact data and are clearly labelled as outbound." },
  { q: "How long do you keep lead data?", a: "Only as long as needed to deliver, report and resolve disputes, as set out in our privacy policy and your agreement." },
];

export default function LeadQualityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Lead quality", href: "/lead-quality" }]}
        eyebrow="Lead quality & compliance"
        title={
          <>
            Quality you can <em className="serif">audit</em>, not just trust.
          </>
        }
        intro="Every lead we deliver passes written, pre-agreed checks and carries the evidence to prove it. Here is exactly what those checks are."
        actions={<ButtonLink href="/contact?intent=sample">Request a sample lead</ButtonLink>}
      />

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="The framework" title="Five gates, applied to every lead" />
          <Reveal className="mt-5">
            <div className={styles.explorer}>
              <QualificationExplorer />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <SectionHeading
                eyebrow="Verification stack"
                title="Automated checks before a human ever sees the lead"
              />
              <div className={styles.verGrid}>
                {verification.map((v, i) => (
                  <Reveal key={v.title} delay={(i % 2) * 0.06}>
                    <div className={styles.ver}>
                      <v.icon size={19} aria-hidden="true" />
                      <h3>{v.title}</h3>
                      <p>{v.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="col-lg-5">
              <div style={{ position: "sticky", top: "calc(var(--q-header-h) + 2rem)" }}>
                <Reveal delay={0.1}>
                  <LeadRecord
                    title="Standard lead record"
                    fields={[
                      "Full name",
                      "Verified phone & line type",
                      "Validated email",
                      "Location & service area",
                      "Qualification answers",
                      "Consent text & timestamp",
                      "IP address & page URL",
                      "Source, campaign & creative",
                      "Lead ID & delivery log",
                    ]}
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Replacement policy"
            title="When a lead isn't right, we fix it"
            intro="Specific terms, including the review window, are set out in your service agreement. This is how the process works."
          />
          <div className="row g-4 mt-4">
            {replacement.map((r, i) => (
              <div key={r.title} className="col-md-4">
                <Reveal delay={i * 0.08} className="h-100">
                  <div className={styles.rep}>
                    <span>
                      <r.icon size={20} aria-hidden="true" />
                    </span>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading eyebrow="Compliance FAQ" title="Questions from compliance teams" />
            </div>
            <div className="col-lg-8">
              <Faq items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Want to inspect a lead before you commit?" />
    </>
  );
}
