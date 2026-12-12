import { Check, Webhook, Mail, MessageSquare, LayoutDashboard, Database, CalendarCheck } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { processSteps } from "@/content/common";
import { pageMetadata } from "@/lib/seo";
import inner from "@/components/sections/Inner.module.scss";
import styles from "./HowItWorks.module.scss";

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "A simple five-step process: understand your business, build your campaign, generate opportunities, qualify prospects, then deliver and optimize.",
  path: "/how-it-works",
});

const detail = [
  {
    we: ["Learn your industry and services", "Understand your target audience", "Agree your objectives and expected volume"],
    you: ["Share your ideal customer profile", "Tell us how your team follows up today"],
    output: "A clear understanding of your goals",
  },
  {
    we: ["Define target locations", "Build prospect profiles", "Set qualification criteria with you"],
    you: ["Approve locations and criteria", "Confirm how you want leads or appointments delivered"],
    output: "An agreed campaign plan",
  },
  {
    we: ["Launch targeted campaigns", "Attract relevant prospects", "Monitor early results"],
    you: ["Keep us updated on capacity", "Flag any changes to your offer"],
    output: "A flow of relevant prospects",
  },
  {
    we: ["Verify prospect information", "Assess suitability against agreed criteria", "Filter out prospects who don't fit"],
    you: ["Share feedback on prospect quality"],
    output: "Prospects that match your criteria",
  },
  {
    we: ["Deliver leads or appointments", "Review campaign performance", "Optimize targeting and qualification"],
    you: ["Follow up quickly and share outcomes", "Join regular performance reviews"],
    output: "A consistent, improving sales pipeline",
  },
];

const delivery = [
  { icon: Database, name: "Direct CRM push", text: "Most major CRMs, with field mapping" },
  { icon: Webhook, name: "Webhook / API", text: "JSON to any endpoint, in real time" },
  { icon: CalendarCheck, name: "Booked appointments", text: "Meetings scheduled on your calendar" },
  { icon: Mail, name: "Email alerts", text: "Formatted lead summaries per rep" },
  { icon: MessageSquare, name: "SMS alerts", text: "Instant notification on mobile" },
  { icon: LayoutDashboard, name: "Client dashboard", text: "Every lead, source and status" },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "How it works", href: "/how-it-works" }]}
        eyebrow="How it works"
        title={
          <>
            A simple process. A <em className="serif">smarter</em> sales pipeline.
          </>
        }
        intro="We learn your business, build a campaign around your ideal customer, then generate, qualify and deliver opportunities, reviewing performance as we go."
        actions={<ButtonLink href="/contact?intent=call">Book a consultation</ButtonLink>}
      />

      <section className="section">
        <div className="container">
          <ol className={styles.phases}>
            {processSteps.map((p, i) => (
              <Reveal as="li" key={p.title} className={styles.phase}>
                <div className={styles.phaseHead}>
                  <span className={styles.phaseNum}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className={styles.phaseTime}>{p.time}</p>
                    <h2 className="display-3 mb-2">{p.title}</h2>
                    <p className="text-muted-q mb-0">{p.text}</p>
                  </div>
                </div>
                <div className={styles.phaseGrid}>
                  <div>
                    <p className={styles.col}>What we do</p>
                    <ul className={inner.checkList}>
                      {detail[i].we.map((t) => (
                        <li key={t}>
                          <Check size={16} aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className={styles.col}>What we need from you</p>
                    <ul className={inner.checkList}>
                      {detail[i].you.map((t) => (
                        <li key={t}>
                          <Check size={16} aria-hidden="true" /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.output}>
                    <p className={styles.col}>Outcome</p>
                    <p className={styles.outputText}>{detail[i].output}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Delivery"
            title="Leads arrive where your team already works"
            intro="Choose one channel or combine several. Routing rules can split leads by geography, product, language or rep availability."
          />
          <div className="row g-3 mt-4">
            {delivery.map((d, i) => (
              <div key={d.name} className="col-sm-6 col-lg-4">
                <Reveal delay={(i % 3) * 0.06} className="h-100">
                  <div className={styles.deliv}>
                    <d.icon size={20} aria-hidden="true" />
                    <div>
                      <h3>{d.name}</h3>
                      <p>{d.text}</p>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
