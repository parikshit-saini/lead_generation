import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";
import styles from "./PageHero.module.scss";

type Crumb = { label: string; href: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  crumbs?: Crumb[];
};

/** Inner-page hero with breadcrumbs (+ BreadcrumbList JSON-LD). */
export default function PageHero({ eyebrow, title, intro, actions, aside, crumbs = [] }: Props) {
  const all = [{ label: "Home", href: "/" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };

  return (
    <section className={`${styles.hero} ${aside ? styles.withAside : ""}`}>
      <div className={`${styles.bg} grid-backdrop`} aria-hidden="true" />
      <div className="container position-relative">
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <ol>
            {all.map((c, i) => (
              <li key={c.href}>
                {i < all.length - 1 ? (
                  <>
                    <Link href={c.href}>{c.label}</Link>
                    <ChevronRight size={13} aria-hidden="true" />
                  </>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="row align-items-center g-5">
          <div className={aside ? "col-lg-6" : "col-lg-9"}>
            <div className="hero-in">
              {eyebrow && <p className="eyebrow">{eyebrow}</p>}
              <h1 className="display-hero mb-4">{title}</h1>
              {intro && <p className="lead-text mb-0" style={{ maxWidth: 620 }}>{intro}</p>}
              {actions && <div className="d-flex flex-wrap gap-3 mt-4 pt-2">{actions}</div>}
            </div>
          </div>
          {aside && (
            <div className="col-lg-6">
              <Reveal delay={0.15}>{aside}</Reveal>
            </div>
          )}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
