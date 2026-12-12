"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ButtonLink from "@/components/ui/ButtonLink";
import { Icon } from "@/lib/icons";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { primaryNav } from "@/content/site";
import styles from "./Header.module.scss";

type MenuKey = "services" | "industries" | null;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  // Escape + outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const enter = (key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ""}`}>
      <div className={`container ${styles.bar}`}>
        <Logo />

        <nav ref={navRef} aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {(["services", "industries"] as const).map((key) => (
              <li key={key} onMouseEnter={() => enter(key)} onMouseLeave={leave} className={styles.hasMenu}>
                <button
                  type="button"
                  className={`${styles.link} ${isActive("/" + key) ? styles.active : ""}`}
                  aria-expanded={open === key}
                  aria-controls={`menu-${key}`}
                  onClick={() => setOpen(open === key ? null : key)}
                >
                  {key === "services" ? "Services" : "Industries"}
                  <ChevronDown size={15} className={open === key ? styles.rot : ""} aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {open === key && (
                    <motion.div
                      id={`menu-${key}`}
                      className={styles.mega}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className={styles.megaGrid}>
                        {(key === "services" ? services : industries).map((item) => (
                          <Link key={item.slug} href={`/${key}/${item.slug}`} className={styles.megaItem}>
                            <span className={styles.megaIcon}>
                              <Icon name={item.icon} size={18} />
                            </span>
                            <span>
                              <strong>{item.name}</strong>
                              <small>{"short" in item ? item.short : item.leadTypes.slice(0, 3).join(" · ")}</small>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className={styles.megaFoot}>
                        <span>
                          {key === "services"
                            ? "Not sure which service fits? We'll recommend one on a short call."
                            : "Don't see your industry? We build custom qualification programs."}
                        </span>
                        <Link href={`/${key}`} className="text-link">
                          View all {key} <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${styles.link} ${isActive(item.href) ? styles.active : ""}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/contact?intent=call" className={styles.talk}>
            Talk to Our Team
          </Link>
          <ButtonLink href="/contact?intent=quote" size="sm">
            Get a Free Quote
          </ButtonLink>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            className={styles.drawer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav
              aria-label="Mobile"
              className="container"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMobile(false);
              }}
            >
              {(["services", "industries"] as const).map((key) => (
                <div key={key} className={styles.mGroup}>
                  <button
                    type="button"
                    className={styles.mHead}
                    aria-expanded={mobileSection === key}
                    onClick={() => setMobileSection(mobileSection === key ? null : key)}
                  >
                    {key === "services" ? "Services" : "Industries"}
                    <ChevronDown size={18} className={mobileSection === key ? styles.rot : ""} aria-hidden="true" />
                  </button>
                  {mobileSection === key && (
                    <ul className={styles.mSub}>
                      <li>
                        <Link href={`/${key}`}>All {key}</Link>
                      </li>
                      {(key === "services" ? services : industries).map((i) => (
                        <li key={i.slug}>
                          <Link href={`/${key}/${i.slug}`}>{i.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {primaryNav.map((item) => (
                <Link key={item.href} href={item.href} className={styles.mLink}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" className={styles.mLink}>
                Contact
              </Link>
              <div className="d-grid gap-2 mt-4">
                <ButtonLink href="/contact?intent=quote">Get a Free Quote</ButtonLink>
                <ButtonLink href="/contact?intent=call" variant="secondary" arrow={false}>
                  Talk to Our Team
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
