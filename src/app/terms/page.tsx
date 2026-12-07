import PageHero from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Terms of Service",
  description: `Terms governing use of the ${site.name} website.`,
  path: "/terms",
});

/* TEMPLATE — have this reviewed by your legal counsel before publishing. */
export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Terms of service", href: "/terms" }]} eyebrow="Legal" title="Terms of service" intro="Last updated: [date]" />
      <section className="section-sm">
        <div className="container">
          <div className="prose">
            <p>
              <strong>Template notice:</strong> replace bracketed text and have these terms reviewed before publishing.
              Commercial terms for lead generation programs are set out in each client&apos;s service agreement.
            </p>
            <h2>1. Use of this website</h2>
            <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
            <h2>2. Information on this site</h2>
            <p>Content is provided for general information. Illustrations, dashboards and sample records shown on this site are examples, not guarantees of results.</p>
            <h2>3. Intellectual property</h2>
            <p>All content, design and code on this site belong to {site.legalName} unless stated otherwise.</p>
            <h2>4. Limitation of liability</h2>
            <p>[Insert limitation of liability clause appropriate to your jurisdiction.]</p>
            <h2>5. Governing law</h2>
            <p>[Insert governing law and jurisdiction.]</p>
            <h2>6. Contact</h2>
            <p>
              Questions about these terms: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
