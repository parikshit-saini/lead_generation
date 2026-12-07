export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: "Inbox" | "PhoneCall" | "CalendarCheck" | "Radar" | "RefreshCw";
  summary: string;
  metaDescription: string;
  bestFor: string[];
  deliverables: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  fields: string[];
  pricingModel: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "exclusive-inbound-leads",
    name: "Exclusive Inbound Leads",
    short: "Consent-based, intent-verified leads delivered to one buyer only.",
    icon: "Inbox",
    summary:
      "We run targeted campaigns that attract people actively looking for what you sell, verify every submission, and deliver it to you alone, in real time.",
    metaDescription:
      "Exclusive, consent-based inbound leads verified for intent, contactability and fit, then delivered in real time to your CRM.",
    bestFor: [
      "Teams that want to own the first conversation",
      "Mortgage, insurance, solar and home-services sales floors",
      "Buyers tired of shared, recycled lead lists",
    ],
    deliverables: [
      { title: "Single-buyer exclusivity", text: "Each lead is sold to you only. It is never resold, aged or shared." },
      { title: "Real-time delivery", text: "Leads arrive in your CRM, inbox or dialer seconds after they qualify." },
      { title: "Verified contact data", text: "Phone, email and address checks happen before a lead reaches you." },
      { title: "Consent records", text: "Each record carries its consent text, timestamp, IP and source page." },
    ],
    steps: [
      { title: "Define your buyer", text: "Geography, product, eligibility and intent thresholds you set together with us." },
      { title: "Launch campaigns", text: "Search, social and content campaigns built for your offer and market." },
      { title: "Verify & filter", text: "Automated checks plus rules that reject anything outside your criteria." },
      { title: "Deliver & report", text: "Real-time delivery, with source and outcome reporting on every lead." },
    ],
    fields: ["Name & verified phone", "Email (validated)", "Location / service area", "Product interest", "Timeline to act", "Budget or loan range", "Consent text & timestamp", "Source & campaign"],
    pricingModel: "Typically priced per qualified lead, with volume caps you control.",
    faqs: [
      { q: "Are leads really exclusive?", a: "Yes. Exclusivity is written into the service agreement: a lead delivered to you is not sold to anyone else." },
      { q: "What happens if a lead is invalid?", a: "Leads that fail agreed criteria, such as a disconnected number, can be submitted for review and replacement under the policy in your agreement." },
      { q: "Can I pause or cap volume?", a: "Yes. Daily and weekly caps, schedules and geography can be changed at any time." },
    ],
  },
  {
    slug: "live-call-transfers",
    name: "Live Call Transfers",
    short: "Pre-qualified prospects connected live to your team, on the phone.",
    icon: "PhoneCall",
    summary:
      "Our agents confirm intent and eligibility on the call, then warm-transfer the prospect to your available rep, with a summary on screen before they say hello.",
    metaDescription:
      "Warm live call transfers: prospects pre-qualified by trained agents and connected directly to your sales team in real time.",
    bestFor: [
      "High-ticket offers where speed-to-lead decides the deal",
      "Teams with available closers during business hours",
      "Campaigns that need human qualification, not forms",
    ],
    deliverables: [
      { title: "Warm introductions", text: "The agent stays on the line, introduces the prospect and hands over context." },
      { title: "Scripted qualification", text: "Questions built from your criteria and reviewed before launch." },
      { title: "Call recordings", text: "Every transfer recorded where permitted, so you can review quality." },
      { title: "Minimum call duration", text: "Billable transfers are defined by a minimum connected duration you agree." },
    ],
    steps: [
      { title: "Script & criteria", text: "We write the qualification script with you and agree what counts as billable." },
      { title: "Routing setup", text: "Connect your numbers, queues and business hours." },
      { title: "Qualify on call", text: "Agents verify intent, eligibility and decision-maker status." },
      { title: "Transfer & log", text: "Warm handover with a CRM note and recording link." },
    ],
    fields: ["Caller name & number", "Qualification answers", "Decision-maker confirmed", "Call recording link", "Transfer timestamp", "Agent notes"],
    pricingModel: "Usually priced per billable transfer above an agreed call duration.",
    faqs: [
      { q: "What if nobody on my team is available?", a: "We follow your routing rules: overflow to another rep, schedule a callback, or pause transfers outside your hours." },
      { q: "Do you record calls?", a: "Where it is legally permitted and disclosed, yes. Recordings are shared with you for quality review." },
    ],
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    short: "Qualified meetings booked straight into your reps' calendars.",
    icon: "CalendarCheck",
    summary:
      "We contact, qualify and nurture prospects, then book confirmed meetings into your calendar with reminders, so your team only shows up to real conversations.",
    metaDescription:
      "B2B and B2C appointment setting: qualified meetings booked into your calendar with reminders and full prospect context.",
    bestFor: [
      "Consultative sales with longer conversations",
      "Field teams and advisors with limited time",
      "B2B teams that measure pipeline, not lead counts",
    ],
    deliverables: [
      { title: "Confirmed meetings", text: "Booked against your calendar availability, with confirmation from the prospect." },
      { title: "Pre-meeting brief", text: "Who they are, what they need and why they agreed to meet." },
      { title: "Reminder sequence", text: "Email and SMS reminders to protect your show rate." },
      { title: "Reschedule handling", text: "We rebook no-shows and cancellations where the prospect agrees." },
    ],
    steps: [
      { title: "Calendar & ICP", text: "Connect calendars and define who is worth a meeting." },
      { title: "Outreach", text: "Multi-channel contact to inbound or targeted prospects." },
      { title: "Qualify & book", text: "Discovery questions, then a confirmed time slot." },
      { title: "Remind & report", text: "Reminders, attendance tracking and outcome reporting." },
    ],
    fields: ["Contact & company", "Role / decision power", "Need & current solution", "Budget & timeline", "Meeting time & channel", "Brief for the rep"],
    pricingModel: "Priced per held appointment or as a monthly program.",
    faqs: [
      { q: "Do I pay for no-shows?", a: "Most programs are billed on held meetings. The exact definition is agreed before launch." },
      { q: "Which calendars do you support?", a: "Google Calendar, Microsoft 365 and most scheduling tools that support shared booking links." },
    ],
  },
  {
    slug: "b2b-outbound-prospecting",
    name: "B2B Outbound Prospecting",
    short: "Account research, multi-channel outreach and sales-ready conversations.",
    icon: "Radar",
    summary:
      "We build verified account and contact lists around your ideal customer profile, run personalised email, phone and LinkedIn outreach, and hand over replies that are ready for sales.",
    metaDescription:
      "Outbound B2B prospecting: ICP research, verified contact data and multi-channel outreach that turns cold accounts into sales conversations.",
    bestFor: [
      "SaaS, IT services and professional services firms",
      "Teams entering a new market or segment",
      "Founders who need pipeline before hiring SDRs",
    ],
    deliverables: [
      { title: "ICP & account mapping", text: "Target accounts and buying committees researched and verified." },
      { title: "Personalised sequences", text: "Messaging written for each segment, tested and refined weekly." },
      { title: "Deliverability care", text: "Domain setup, warm-up and sending limits managed to protect your reputation." },
      { title: "Qualified replies", text: "Interested prospects qualified and handed over, or booked as meetings." },
    ],
    steps: [
      { title: "ICP workshop", text: "Industries, company size, roles, triggers and disqualifiers." },
      { title: "List building", text: "Accounts and contacts sourced, verified and enriched." },
      { title: "Outreach", text: "Email, phone and social touches in a coordinated sequence." },
      { title: "Handover", text: "Positive replies qualified and passed to your team." },
    ],
    fields: ["Company & firmographics", "Contact & verified email", "Role & seniority", "Trigger / reason to reach out", "Reply & interest level", "Next step agreed"],
    pricingModel: "Usually a monthly program with a pipeline target, or per qualified meeting.",
    faqs: [
      { q: "Do you send from our domain?", a: "We recommend secondary domains we set up and warm for you, to protect your primary domain." },
      { q: "Is outbound compliant?", a: "Campaigns follow the rules of each target market, including opt-out handling and lawful-basis requirements where they apply." },
    ],
  },
  {
    slug: "lead-nurture-reactivation",
    name: "Lead Nurture & Reactivation",
    short: "Turn the leads you already paid for into booked conversations.",
    icon: "RefreshCw",
    summary:
      "Most CRMs hold hundreds of leads that went quiet. We re-engage them with compliant, personalised follow-up and pass back the ones that are ready to talk.",
    metaDescription:
      "Lead nurture and database reactivation: re-engage aged CRM leads with compliant follow-up and recover sales conversations you already paid for.",
    bestFor: [
      "Companies with large, under-worked CRMs",
      "Teams whose reps only call new leads",
      "Seasonal businesses between peaks",
    ],
    deliverables: [
      { title: "Database audit", text: "Segment by age, stage and consent status before anything is sent." },
      { title: "Re-engagement sequences", text: "SMS, email and call follow-up with relevant offers." },
      { title: "Hot-lead alerts", text: "Re-engaged prospects flagged to your team immediately." },
      { title: "CRM hygiene", text: "Duplicates, bad numbers and opt-outs cleaned and tagged." },
    ],
    steps: [
      { title: "Audit", text: "Review data quality and permission to contact." },
      { title: "Segment", text: "Group by stage, product and reason they went cold." },
      { title: "Re-engage", text: "Run personalised, compliant follow-up." },
      { title: "Hand back", text: "Pass interested prospects to sales with full context." },
    ],
    fields: ["Original lead record", "Re-engagement channel", "Response & intent", "Updated timeline", "Opt-out status", "Recommended next action"],
    pricingModel: "Priced as a project per database size, or per re-engaged conversation.",
    faqs: [
      { q: "How old can the leads be?", a: "It depends on the consent you hold. We audit permission to contact before any outreach starts." },
      { q: "Will you work inside our CRM?", a: "Yes. We can work directly in common CRMs or via a secure export and import." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
