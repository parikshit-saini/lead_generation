import { Target, SlidersHorizontal, MessagesSquare, Headset, Mail, Phone, MapPin, Clock } from "lucide-react";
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
  description: `${site.name} provides customized lead generation, prospect qualification and appointment setting for mortgage professionals, real estate agents, insurance providers and businesses.`,
  path: "/about",
});

const principles = [
  { icon: Target, title: "Targeted campaigns", text: "Campaigns built around your ideal customer, locations and goals." },
  { icon: SlidersHorizontal, title: "Customized criteria", text: "Qualification criteria agreed with you before a campaign starts." },
  { icon: MessagesSquare, title: "Clear communication", text: "Clear lead delivery, regular updates and performance tracking." },
  { icon: Headset, title: "Dedicated support", text: "A dedicated account contact who knows your business." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        eyebrow="About us"
        title={
          <>
            Your trusted partner for <em className="serif">smarter</em> lead generation.
          </>
        }
        intro={`At ${site.name}, we believe successful business growth starts with connecting with the right people.`}
      />

      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <Reveal>
                <div className={styles.statement}>
                  <p className={styles.quote}>
                    “Help businesses spend less time searching for prospects and more time building valuable customer
                    relationships.”
                  </p>
                  <p className={styles.attr}>Our Mission</p>
                </div>
              </Reveal>
            </div>
            <div className="col-lg-6">
              <SectionHeading eyebrow="Who we are" title="Meaningful opportunities that support your business goals" />
              <Reveal delay={0.1}>
                <p className="text-muted-q mt-3">
                  We provide customized lead generation solutions that help mortgage professionals, real estate agents,
                  insurance providers and businesses build stronger sales pipelines.
                </p>
                <p className="text-muted-q">
                  From identifying potential customers to qualifying prospects and arranging appointments, our focus is on
                  delivering meaningful opportunities that support your business goals.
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
              <SectionHeading eyebrow="Get in touch" title="Talk to our team" />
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
