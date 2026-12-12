/** Shared content blocks used across several pages. */

export const qualificationGates = [
  {
    key: "consent",
    title: "Consent",
    question: "Did they agree to be contacted, by you?",
    text: "Every lead is captured with clear, specific consent language. We store the wording, timestamp, IP address and page so the record stands up to scrutiny.",
    checks: ["Consent text stored", "Timestamp & IP logged", "Source page archived"],
  },
  {
    key: "identity",
    title: "Identity",
    question: "Is this a real, reachable person?",
    text: "Phone numbers are checked for line type and status, emails are validated, and duplicates or suspicious patterns are rejected automatically.",
    checks: ["Phone line validated", "Email deliverable", "Duplicate & fraud screen"],
  },
  {
    key: "fit",
    title: "Fit",
    question: "Do they match who you actually serve?",
    text: "Geography, product, property, company size or licence state: your disqualifiers are enforced before delivery, not argued about afterwards.",
    checks: ["Service area match", "Eligibility rules", "Exclusions enforced"],
  },
  {
    key: "intent",
    title: "Intent",
    question: "Are they actively looking to act?",
    text: "Timeline, budget and need questions are tuned to your sales cycle, so you know whether a lead is ready now or needs nurture.",
    checks: ["Need confirmed", "Timeline captured", "Budget range noted"],
  },
  {
    key: "handover",
    title: "Handover",
    question: "Does your rep have what they need to win?",
    text: "Leads arrive in your CRM in real time with every answer, source and note attached, routed to the right person on your team.",
    checks: ["Real-time CRM push", "Routing rules applied", "Full context attached"],
  },
];

export const processSteps = [
  { title: "Understand Your Business", time: "Step 1", text: "We learn your industry, target audience and objectives." },
  { title: "Build Your Campaign", time: "Step 2", text: "We define locations, prospect profiles and qualification criteria." },
  { title: "Generate Opportunities", time: "Step 3", text: "We execute targeted campaigns to attract relevant prospects." },
  { title: "Qualify Prospects", time: "Step 4", text: "We verify information and assess suitability against agreed criteria." },
  { title: "Deliver and Optimize", time: "Step 5", text: "We deliver leads or appointments and review campaign performance." },
];

export const homeFaqs = [
  {
    q: "What industries do you serve?",
    a: "We support mortgage, lending, real estate, insurance, home services and B2B businesses.",
  },
  {
    q: "Are your leads exclusive?",
    a: "Lead exclusivity will be defined in each campaign agreement. We can offer exclusive arrangements where agreed.",
  },
  {
    q: "Can you generate leads in specific locations?",
    a: "Yes. Campaigns can be designed around your target countries, states, cities and service areas.",
  },
  {
    q: "Do you provide appointment setting?",
    a: "Yes. We can contact, qualify and schedule prospects based on your requirements.",
  },
  {
    q: "How is pricing determined?",
    a: "Pricing depends on the industry, target geography, campaign type, qualification criteria and expected volume.",
  },
  {
    q: "How do we get started?",
    a: "Book a consultation with our team. We'll discuss your business objectives and recommend a suitable campaign.",
  },
];
