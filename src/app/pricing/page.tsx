import { MapPin, SlidersHorizontal, Gauge, Layers, CalendarRange, ShieldCheck } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import EngagementModels from "@/components/sections/EngagementModels";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";
import styles from "./Pricing.module.scss";

export const metadata = pageMetadata({
  title: "Pricing & Engagement Models",
  description:
    "Pay per qualified lead, per live transfer or appointment, or through a managed monthly program. See what shapes the price of a lead generation campaign.",
  path: "/pricing",
});

const factors = [
  { icon: Layers, title: "Industry & product", text: "Competitive, high-value markets cost more to reach than niche ones." },
  { icon: MapPin, title: "Geography", text: "National reach is cheaper per lead than a few postcodes." },
  { icon: SlidersHorizontal, title: "Criteria strictness", text: "Each additional filter raises quality, and cost per lead." },
  { icon: Gauge, title: "Hand-off type", text: "Live transfers and held meetings include agent time." },
  { icon: CalendarRange, title: "Volume & commitment", text: "Steady monthly volume allows more efficient campaigns." },
  { icon: ShieldCheck, title: "Exclusivity & compliance", text: "Exclusive, fully documented leads are priced accordingly." },
];

const faqs = [
  { q: "Why don't you publish fixed prices?", a: "Cost per qualified lead varies widely by market, geography and criteria. A fixed price would either overcharge simple campaigns or under-deliver on hard ones. We quote after a discovery call, in writing." },
  { q: "Is there a minimum commitment?", a: "Pilots are deliberately small and time-boxed. Minimums, if any, are stated in your proposal before you sign anything." },
  { q: "Are there setup fees?", a: "Any setup cost, such as custom integration work, is itemised in your proposal. There are no hidden platform fees." },
  { q: "How do I pay?", a: "Billing schedules depend on the model: per-lead and per-appointment programs are typically billed in arrears or from a prepaid balance; managed programs monthly." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing", href: "/pricing" }]}
        eyebrow="Pricing"
        title={
          <>
            Pay for <em className="serif">qualified</em> outcomes. Nothing else.
          </>
        }
        intro="You only pay for leads, calls or meetings that meet the criteria we agree in writing. Choose the model that fits how your team sells."
      />

      <section className="section">
        <div className="container">
          <EngagementModels />
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading
                eyebrow="What shapes your quote"
                title="Six factors, explained upfront"
                intro="We'll show you how each one affects your price, and where loosening or tightening criteria changes the economics."
              />
            </div>
            <div className="col-lg-8">
              <div className={styles.factors}>
                {factors.map((f, i) => (
                  <Reveal key={f.title} delay={(i % 2) * 0.06}>
                    <div className={styles.factor}>
                      <f.icon size={20} aria-hidden="true" />
                      <div>
                        <h3>{f.title}</h3>
                        <p>{f.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <SectionHeading eyebrow="FAQ" title="Pricing questions" />
            </div>
            <div className="col-lg-8">
              <Faq items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Get a written proposal for your market." text="Share your industry, geography and targets. We'll come back with a recommended model, expected cost per qualified opportunity and a pilot plan." />
    </>
  );
}
