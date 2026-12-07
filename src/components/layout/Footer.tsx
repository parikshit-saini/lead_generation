import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { legalNav, site } from "@/content/site";
import styles from "./Footer.module.scss";

const company = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Lead quality & compliance", href: "/lead-quality" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <Logo light />
            <p className={styles.blurb}>
              Exclusive, verified, consent-based leads and sales conversations for teams that measure revenue, not
              contact counts.
            </p>
            <ul className={styles.contact}>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{site.contact.address}</span>
              </li>
            </ul>
          </div>
          <FooterCol cls="col-6 col-md-4 col-lg-3" title="Services" links={services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }))} />
          <FooterCol cls="col-6 col-md-4 col-lg-3" title="Industries" links={industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }))} />
          <FooterCol cls="col-6 col-md-4 col-lg-2" title="Company" links={company} />
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul>
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
            {site.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ cls, title, links }: { cls: string; title: string; links: { label: string; href: string }[] }) {
  return (
    <div className={cls}>
      <h2 className={styles.colTitle}>{title}</h2>
      <ul className={styles.links}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
