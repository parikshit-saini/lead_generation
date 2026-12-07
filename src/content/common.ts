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
  {
    title: "Discovery call",
    time: "Day 1",
    text: "We learn your offer, markets, sales capacity and what a good customer looks like. You get an honest view of fit, volume and likely cost.",
  },
  {
    title: "Qualification blueprint",
    time: "Days 2–5",
    text: "Together we document criteria, disqualifiers, delivery format, caps and what counts as a billable lead. Nothing launches without your sign-off.",
  },
  {
    title: "Pilot campaign",
    time: "Weeks 2–4",
    text: "A controlled pilot with capped volume. We review every lead outcome with you and tune targeting, questions and routing.",
  },
  {
    title: "Scale with reporting",
    time: "Ongoing",
    text: "Volume grows with your capacity. Weekly reporting shows source, quality, contact rates and cost per qualified opportunity.",
  },
];

export const engagementModels = [
  {
    name: "Pay per lead",
    tag: "Most flexible",
    text: "You pay for leads that meet the criteria in your blueprint. Ideal for testing a market or adding steady volume.",
    points: ["Exclusive, real-time leads", "Daily & weekly caps", "Replacement policy for invalid leads", "Pause any time"],
  },
  {
    name: "Pay per appointment or transfer",
    tag: "Sales-ready",
    text: "You pay for live conversations or held meetings. We handle contact, qualification and scheduling.",
    points: ["Live transfers or booked meetings", "Agreed billable definition", "Call recordings & briefs", "Show-rate reminders"],
    featured: true,
  },
  {
    name: "Managed program",
    tag: "Full funnel",
    text: "A monthly program combining lead generation, nurture and appointment setting, run against a pipeline goal.",
    points: ["Dedicated campaign manager", "Multi-channel campaigns", "CRM & reactivation included", "Monthly strategy review"],
  },
];

export const homeFaqs = [
  {
    q: "What makes a lead “qualified”?",
    a: "Before launch we agree on written criteria with you: consent, contactability, fit (such as location or eligibility) and intent (such as timeline and need). Only leads that pass every criterion are delivered and billed.",
  },
  {
    q: "Are your leads shared with other companies?",
    a: "Exclusive leads are delivered to one buyer only and are never resold. If a program uses any other model, it is stated clearly in your agreement before launch.",
  },
  {
    q: "Where do the leads come from?",
    a: "From campaigns we run specifically for you: search, social, content, and calls by our own qualification team. We do not sell scraped or purchased lists as inbound leads, and every record shows its source.",
  },
  {
    q: "How quickly can we start?",
    a: "Most programs move from discovery to a pilot within two to three weeks, depending on your criteria, integrations and compliance review.",
  },
  {
    q: "What happens if a lead is bad?",
    a: "Leads that fail the agreed criteria, such as a disconnected number or out-of-area address, can be flagged and are reviewed and credited under the replacement policy in your agreement.",
  },
  {
    q: "Do you integrate with our CRM?",
    a: "Yes. Leads can be delivered to most major CRMs, by webhook, email, SMS or a shared dashboard, in real time.",
  },
];
