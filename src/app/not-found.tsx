import Link from "next/link";
import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="section text-center">
      <div className="container" style={{ maxWidth: 640 }}>
        <p className="eyebrow">404</p>
        <h1 className="display-2 mb-3">
          This page didn&apos;t <em className="serif">qualify.</em>
        </h1>
        <p className="lead-text mb-4">The page you&apos;re looking for has moved or never existed.</p>
        <div className="d-flex flex-wrap gap-3 justify-content-center">
          <ButtonLink href="/">Back to home</ButtonLink>
          <Link href="/contact" className="q-btn q-btn--secondary">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
