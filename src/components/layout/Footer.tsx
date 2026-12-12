import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { legalNav, site } from "@/content/site";
import styles from "./Footer.module.scss";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Mortgage Leads", href: "/industries/mortgage" },
  { label: "Real Estate Leads", href: "/industries/real-estate" },
  { label: "Insurance Leads", href: "/industries/insurance" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <Logo light />
            <p className={styles.brand}>{site.fullName}</p>
            <p className={styles.blurb}>
              Your trusted partner for smarter lead generation, appointment setting and business growth.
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
          <FooterCol cls="col-sm-6 col-lg-4" title="Quick Links" links={quickLinks} split />
          <FooterCol cls="col-sm-6 col-lg-3" title="Legal Links" links={legalNav} />
        </div>

        <p className={styles.tagline}>{site.tagline}</p>

        <div className={styles.bottom}>
          <p>
            © {year} {site.fullName}. All Rights Reserved.
          </p>
          {site.social.length > 0 && (
            <ul>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  cls,
  title,
  links,
  split = false,
}: {
  cls: string;
  title: string;
  links: { label: string; href: string }[];
  split?: boolean;
}) {
  return (
    <div className={cls}>
      <h2 className={styles.colTitle}>{title}</h2>
      <ul className={`${styles.links} ${split ? styles.split : ""}`}>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
