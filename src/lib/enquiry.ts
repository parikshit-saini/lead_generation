/** Shared enquiry-form schema and validation (used on client and server). */

export const industryOptions = [
  "Mortgage & Lending",
  "Insurance",
  "Real Estate",
  "Home Services",
  "B2B & Technology",
  "Other",
] as const;

export const serviceOptions = [
  "Mortgage lead generation",
  "Real estate lead generation",
  "Insurance lead generation",
  "Digital marketing",
  "Appointment setting",
  "B2B lead generation",
  "Lead nurturing",
  "CRM management",
  "Not sure yet",
] as const;

export const volumeOptions = ["Under 50 / month", "50–200 / month", "200–1,000 / month", "1,000+ / month", "Not sure yet"] as const;

export type Enquiry = {
  industry: string;
  service: string;
  volume: string;
  markets: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  consent: boolean;
  intent: string; // "quote" | "sample" | "call" | "general"
  website?: string; // honeypot
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;

export const stepOneFields: (keyof Enquiry)[] = ["industry", "service", "volume"];

export function validateEnquiry(data: Partial<Enquiry>, fields?: (keyof Enquiry)[]): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const check = (k: keyof Enquiry) => !fields || fields.includes(k);
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  if (check("industry") && !industryOptions.includes(str(data.industry) as never))
    errors.industry = "Please choose your industry.";
  if (check("service") && !serviceOptions.includes(str(data.service) as never))
    errors.service = "Please choose the service you are interested in.";
  if (check("volume") && !volumeOptions.includes(str(data.volume) as never))
    errors.volume = "Please choose an approximate volume.";

  if (check("name")) {
    const name = str(data.name);
    if (name.length < 2) errors.name = "Please enter your full name.";
    else if (name.length > 80) errors.name = "Name is too long.";
  }
  if (check("email") && !EMAIL_RE.test(str(data.email))) errors.email = "Please enter a valid work email.";
  if (check("phone") && str(data.phone) && !PHONE_RE.test(str(data.phone)))
    errors.phone = "Please enter a valid phone number.";
  if (check("company")) {
    const c = str(data.company);
    if (c.length < 2) errors.company = "Please enter your company name.";
    else if (c.length > 120) errors.company = "Company name is too long.";
  }
  if (check("markets") && str(data.markets).length > 160) errors.markets = "Please keep this under 160 characters.";
  if (check("message") && str(data.message).length > 2000) errors.message = "Please keep your message under 2,000 characters.";
  if (check("consent") && data.consent !== true) errors.consent = "Please agree so we can reply to your enquiry.";

  return errors;
}
