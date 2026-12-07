import { Check, Webhook, Mail, MessageSquare, LayoutDashboard, Database, PhoneForwarded } from "lucide-react";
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
    "From discovery call to scaled pipeline: how we define qualification criteria, run a capped pilot, deliver leads in real time and report on every outcome.",
  path: "/how-it-works",
});

const detail = [
  {
    we: ["Understand your offer, markets and sales capacity", "Review current lead sources and conversion", "Give an honest view of feasibility and cost"],
    you: ["Share your ideal customer and disqualifiers", "Tell us how your team follows up today"],
    output: "A clear go / no-go recommendation",
  },
  {
    we: ["Write the qualification blueprint", "Draft scripts, forms and consent language", "Configure delivery, routing and caps"],
    you: ["Approve criteria and billable definition", "Connect your CRM or delivery channel", "Complete your compliance review"],
    output: "A signed-off blueprint and live integration",
  },
  {
    we: ["Launch campaigns at capped volume", "Review every lead outcome with you", "Tune targeting, questions and routing"],
    you: ["Contact leads quickly and tag outcomes", "Join a weekly 30-minute review"],
    output: "Validated cost per qualified opportunity",
  },
  {
    we: ["Increase volume in line with capacity", "Test new channels and audiences", "Report weekly, review strategy monthly"],
    you: ["Keep outcome feedback flowing", "Adjust caps as your team grows"],
    output: "Predictable, growing pipeline",
  },
];

const delivery = [
  { icon: Database, name: "Direct CRM push", text: "Most major CRMs, with field mapping" },
  { icon: Webhook, name: "Webhook / API", text: "JSON to any endpoint, in real time" },
  { icon: PhoneForwarded, name: "Live transfer", text: "Warm transfer to your queue or rep" },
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
            A process designed to <em className="serif">earn</em> your trust.
          </>
        }
        intro="No long contracts on day one and no black box. We agree the rules together, prove quality in a capped pilot, then scale only what works."
        actions={<ButtonLink href="/contact?intent=call">Start with a discovery call</ButtonLink>}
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
