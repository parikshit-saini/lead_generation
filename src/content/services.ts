export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: "Megaphone" | "CalendarCheck" | "Radar" | "RefreshCw" | "Database";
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
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Turn your online presence into a lead generation channel.",
    icon: "Megaphone",
    summary:
      "Build visibility, attract the right audience and generate more business opportunities with search, paid and social campaigns connected to landing pages built to convert.",
    metaDescription:
      "Digital marketing for lead generation: SEO, Google Ads and PPC, Facebook and Instagram marketing, landing pages, lead funnels, website optimization and social media management.",
    bestFor: [
      "Businesses that want a steady flow of enquiries from their own channels",
      "Teams whose website gets traffic but too few leads",
      "Companies entering a new location or market",
    ],
    deliverables: [
      { title: "Search Engine Optimization (SEO)", text: "Improve how your website ranks for the searches your customers make." },
      { title: "Google Ads and PPC Campaigns", text: "Paid search campaigns targeted to your services, locations and budget." },
      { title: "Facebook and Instagram Marketing", text: "Social campaigns that reach the right audience and drive enquiries." },
      { title: "Landing Pages and Lead Funnels", text: "Focused pages and funnels designed to turn visitors into prospects." },
      { title: "Website Optimization", text: "Speed, structure and calls to action improved to convert more visitors." },
      { title: "Social Media Management", text: "Consistent, on-brand posting that keeps your business visible." },
    ],
    steps: [
      { title: "Review", text: "We review your website, channels, competitors and goals." },
      { title: "Plan", text: "We agree target audiences, locations, channels and budget." },
      { title: "Launch", text: "Campaigns, landing pages and tracking go live." },
      { title: "Optimize", text: "We review performance and improve what works." },
    ],
    fields: ["Name & contact details", "Service of interest", "Location", "Source channel & campaign", "Landing page", "Enquiry details"],
    pricingModel: "Priced per campaign based on channels, locations and budget.",
    faqs: [
      { q: "Which channels do you manage?", a: "Search (SEO and Google Ads), Facebook and Instagram, landing pages, website optimization and social media management." },
      { q: "Do I need a new website?", a: "Not always. We can optimize your existing site or build dedicated landing pages for your campaigns." },
    ],
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    short: "Get qualified meetings scheduled on your team's calendar.",
    icon: "CalendarCheck",
    summary:
      "We contact and qualify prospects against your requirements, then schedule meetings on your team's calendar, so your sales team can focus on conversations.",
    metaDescription:
      "Appointment setting: prospects contacted, qualified and scheduled into your team's calendar based on your requirements.",
    bestFor: [
      "Sales teams with limited time for prospecting",
      "Consultative sales with longer conversations",
      "Mortgage, real estate, insurance and B2B teams",
    ],
    deliverables: [
      { title: "Scheduled meetings", text: "Booked against your team's availability." },
      { title: "Prospect details", text: "Who they are, what they need and why they agreed to meet." },
      { title: "Reminders", text: "Reminders to help prospects attend their meeting." },
      { title: "Rescheduling", text: "Missed meetings rebooked where the prospect agrees." },
    ],
    steps: [
      { title: "Calendar & criteria", text: "Connect calendars and define who is worth a meeting." },
      { title: "Outreach", text: "Contact inbound or targeted prospects." },
      { title: "Qualify & book", text: "Qualifying questions, then a confirmed time slot." },
      { title: "Remind & report", text: "Reminders, attendance tracking and reporting." },
    ],
    fields: ["Contact & company", "Role / decision power", "Need & current situation", "Budget & timeline", "Meeting time & channel", "Notes for your team"],
    pricingModel: "Priced per appointment or as a monthly campaign.",
    faqs: [
      { q: "Do I pay for no-shows?", a: "How appointments are billed is defined in your campaign agreement before launch." },
      { q: "Which calendars do you support?", a: "Google Calendar, Microsoft 365 and most scheduling tools that support shared booking links." },
    ],
  },
  {
    slug: "b2b-lead-generation",
    name: "B2B Lead Generation",
    short: "Identify decision-makers, business owners and relevant prospects.",
    icon: "Radar",
    summary:
      "We research the businesses and decision-makers that match your ideal customer, reach out on your behalf, and hand over prospects who are interested in a conversation.",
    metaDescription:
      "B2B lead generation: identify decision-makers, business owners and relevant prospects, with outreach and qualified conversations for your sales team.",
    bestFor: [
      "Professional services, IT and technology firms",
      "Teams entering a new market or segment",
      "Founders who need pipeline before hiring a sales team",
    ],
    deliverables: [
      { title: "Prospect research", text: "Target businesses and decision-makers identified and verified." },
      { title: "Personalised outreach", text: "Messaging written for each segment and refined over time." },
      { title: "Qualified prospects", text: "Interested prospects qualified and handed over, or booked as meetings." },
      { title: "Clear reporting", text: "Regular updates on outreach, responses and results." },
    ],
    steps: [
      { title: "Define your ideal customer", text: "Industries, company size, roles and locations." },
      { title: "Build prospect lists", text: "Businesses and contacts sourced and verified." },
      { title: "Outreach", text: "Email, phone and social touches in a coordinated sequence." },
      { title: "Handover", text: "Interested prospects qualified and passed to your team." },
    ],
    fields: ["Company & industry", "Contact & verified email", "Role & seniority", "Reason to reach out", "Interest level", "Next step agreed"],
    pricingModel: "Usually a monthly campaign, or priced per qualified meeting.",
    faqs: [
      { q: "Who do you target?", a: "Decision-makers, business owners and other relevant prospects that match the profile we agree with you." },
      { q: "Is outreach compliant?", a: "Campaigns follow the rules of each target market, including opt-out handling." },
    ],
  },
  {
    slug: "lead-nurturing",
    name: "Lead Nurturing",
    short: "Follow up with existing prospects and re-engage older databases.",
    icon: "RefreshCw",
    summary:
      "Many businesses hold prospects that were never followed up or went quiet. We re-engage them with relevant follow-up and pass back the ones that are ready to talk.",
    metaDescription:
      "Lead nurturing: follow up with existing prospects and re-engage older databases to recover sales conversations.",
    bestFor: [
      "Businesses with large, under-worked contact lists",
      "Teams whose reps only call new leads",
      "Seasonal businesses between busy periods",
    ],
    deliverables: [
      { title: "Database review", text: "Contacts grouped by age, stage and permission to contact." },
      { title: "Follow-up sequences", text: "SMS, email and call follow-up with relevant messages." },
      { title: "Ready-to-talk alerts", text: "Re-engaged prospects passed to your team quickly." },
      { title: "Clean data", text: "Duplicates, bad numbers and opt-outs cleaned and tagged." },
    ],
    steps: [
      { title: "Review", text: "Check data quality and permission to contact." },
      { title: "Segment", text: "Group by stage, product and reason they went quiet." },
      { title: "Follow up", text: "Run personalised, compliant follow-up." },
      { title: "Hand back", text: "Pass interested prospects to sales with full context." },
    ],
    fields: ["Original contact record", "Follow-up channel", "Response & interest", "Updated timeline", "Opt-out status", "Recommended next action"],
    pricingModel: "Priced per project based on database size, or per re-engaged prospect.",
    faqs: [
      { q: "How old can the contacts be?", a: "It depends on the permission you hold. We check permission to contact before any outreach starts." },
      { q: "Will you work inside our CRM?", a: "Yes. We can work directly in common CRMs or via a secure export and import." },
    ],
  },
  {
    slug: "crm-management",
    name: "CRM Management",
    short: "Organize, track and manage your sales pipeline.",
    icon: "Database",
    summary:
      "We help you keep your CRM organized: leads recorded and assigned correctly, pipeline stages kept up to date, and reporting that shows where every opportunity stands.",
    metaDescription:
      "CRM management: organize, track and manage your sales pipeline with clean data, clear stages and pipeline reporting.",
    bestFor: [
      "Teams whose CRM has become cluttered or out of date",
      "Businesses receiving leads from several sources",
      "Managers who need a clear view of the pipeline",
    ],
    deliverables: [
      { title: "Pipeline setup", text: "Stages, fields and lead sources organized around how you sell." },
      { title: "Lead routing", text: "New leads recorded and assigned to the right person." },
      { title: "Data cleanup", text: "Duplicates merged, records completed and outdated data tagged." },
      { title: "Pipeline reporting", text: "Clear reports on lead volume, progress and results." },
    ],
    steps: [
      { title: "Audit", text: "Review your current CRM, data and process." },
      { title: "Organize", text: "Set up stages, fields, sources and routing." },
      { title: "Maintain", text: "Keep records accurate and up to date." },
      { title: "Report", text: "Share regular pipeline reports with your team." },
    ],
    fields: ["Lead source", "Owner / assigned rep", "Pipeline stage", "Last contact date", "Next action", "Outcome"],
    pricingModel: "Priced as a setup project or a monthly service.",
    faqs: [
      { q: "Which CRMs do you work with?", a: "Most common CRMs. Tell us which one you use and we'll confirm." },
      { q: "Can you connect it to our lead campaigns?", a: "Yes. Leads from your campaigns can be delivered straight into your CRM." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
