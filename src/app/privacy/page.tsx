import PageHero from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, stores and protects personal information.`,
  path: "/privacy",
});

/* TEMPLATE — have this reviewed by your legal counsel before publishing. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={[{ label: "Privacy policy", href: "/privacy" }]} eyebrow="Legal" title="Privacy policy" intro="Last updated: [date]" />
      <section className="section-sm">
        <div className="container">
          <div className="prose">
            <p>
              <strong>Template notice:</strong> this policy is a starting structure. Replace bracketed text and have it
              reviewed for the jurisdictions you operate in before publishing.
            </p>
            <h2>1. Who we are</h2>
            <p>
              {site.legalName} (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;) operates this website. Contact us at{" "}
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </p>
            <h2>2. Information we collect</h2>
            <ul>
              <li>Details you submit through our forms, such as name, company, email, phone and enquiry details.</li>
              <li>Technical data such as IP address, browser type and pages visited.</li>
              <li>For lead generation campaigns: information consumers provide, with the consent records described on our lead quality page.</li>
            </ul>
            <h2>3. How we use information</h2>
            <p>To respond to enquiries, provide and improve our services, deliver leads to the business a consumer consented to hear from, meet legal obligations and keep our services secure.</p>
            <h2>4. Sharing</h2>
            <p>We do not sell enquiry data from this website. Lead data is shared only with the client named in the consumer&apos;s consent, and with service providers acting on our instructions.</p>
            <h2>5. Retention</h2>
            <p>[Describe retention periods for enquiries, lead records and consent evidence.]</p>
            <h2>6. Your rights</h2>
            <p>[Describe access, correction, deletion and opt-out rights applicable in your jurisdictions, and how to exercise them.]</p>
            <h2>7. Security</h2>
            <p>We use encryption in transit, access controls and least-privilege practices to protect personal data.</p>
            <h2>8. Changes</h2>
            <p>We may update this policy and will revise the date above when we do.</p>
          </div>
        </div>
      </section>
    </>
  );
}
