export type Industry = {
  slug: string;
  name: string;
  icon: "Home" | "Building2" | "HeartPulse" | "Wrench" | "Sun" | "Briefcase";
  headline: string;
  intro: string;
  metaDescription: string;
  leadTypes: string[];
  challenges: { title: string; text: string }[];
  criteria: string[];
  services: string[]; // service slugs
};

export const industries: Industry[] = [
  {
    slug: "mortgage",
    name: "Mortgage & Lending",
    icon: "Home",
    headline: "High-intent mortgage leads that create opportunities.",
    intro:
      "Connect with homeowners and prospective buyers looking for mortgage financing solutions. Reach prospects based on agreed locations, eligibility criteria and financing requirements.",
    metaDescription:
      "Mortgage lead generation: new home purchase, refinance, FHA, VA and conventional, home equity, cash-out and reverse mortgage prospects in your target locations.",
    leadTypes: [
      "New Home Purchase Mortgage Leads",
      "Mortgage Refinance Leads",
      "FHA, VA and Conventional Loan Inquiries",
      "Home Equity and Cash-Out Refinance Prospects",
      "Reverse Mortgage Inquiries",
    ],
    challenges: [
      { title: "Too much time searching", text: "Your loan officers should be talking to borrowers, not hunting for them." },
      { title: "Browsers vs. real borrowers", text: "Financing need, property and timeline questions help separate research from intent." },
      { title: "The right locations", text: "Campaigns are built around the states and areas you are licensed to serve." },
    ],
    criteria: ["Loan purpose", "Property type & value range", "Estimated loan amount", "Timeline to act", "Location / licensed state", "Financing requirements"],
    services: ["appointment-setting", "lead-nurturing", "digital-marketing"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    headline: "Connect with buyers and sellers ready to make a move.",
    intro:
      "Build a stronger property sales pipeline with targeted real estate prospecting. Find relevant prospects based on property preferences, budget, location and buying or selling timelines.",
    metaDescription:
      "Real estate lead generation: residential buyer leads, motivated seller leads, property investor leads and commercial real estate prospects, targeted by location.",
    leadTypes: [
      "Residential Property Buyer Leads",
      "Motivated Home Seller Leads",
      "Property Investor Leads",
      "Commercial Real Estate Prospects",
      "Location-Based Buyer and Seller Targeting",
    ],
    challenges: [
      { title: "Long, uneven timelines", text: "Nurturing keeps longer-term prospects warm until they are ready to move." },
      { title: "The right agent", text: "Prospects can be routed by area, price range or property type." },
      { title: "Portal dependency", text: "Your own flow of prospects means less reliance on shared portal enquiries." },
    ],
    criteria: ["Target area / postcode", "Budget / price range", "Buying, selling or both", "Property preferences", "Buying or selling timeline", "Financing status"],
    services: ["appointment-setting", "lead-nurturing", "digital-marketing"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    icon: "HeartPulse",
    headline: "Reach more potential insurance customers.",
    intro:
      "Expand your customer base with targeted insurance prospects matched to your business requirements. Our campaigns focus on relevant prospects and agreed qualification requirements.",
    metaDescription:
      "Insurance lead generation: life, health, auto and home insurance leads, plus Medicare and other insurance inquiries where applicable.",
    leadTypes: [
      "Life Insurance Leads",
      "Health Insurance Leads",
      "Auto Insurance Leads",
      "Home Insurance Leads",
      "Medicare and Other Insurance Inquiries, Where Applicable",
    ],
    challenges: [
      { title: "Licence and state coverage", text: "Prospects are matched to the states and lines you write." },
      { title: "Timing matters", text: "Renewal dates and life events signal when a prospect is ready to switch." },
      { title: "Regulated outreach", text: "Contact permission and call rules are built into every campaign." },
    ],
    criteria: ["Coverage type", "Licensed state", "Current carrier", "Renewal / start date", "Household size", "Preferred contact time"],
    services: ["appointment-setting", "lead-nurturing", "digital-marketing"],
  },
  {
    slug: "home-services",
    name: "Home Services",
    icon: "Wrench",
    headline: "Homeowners who need the job done, in the areas you serve.",
    intro:
      "Roofing, HVAC, plumbing, remodelling and restoration leads verified for homeownership, service area and project scope, with booked estimates available.",
    metaDescription:
      "Home services leads for roofing, HVAC, plumbing, remodelling and restoration, verified for homeownership and service area.",
    leadTypes: ["Roofing", "HVAC", "Plumbing", "Remodelling", "Windows & doors", "Restoration"],
    challenges: [
      { title: "Service-area waste", text: "Postcode-level targeting stops you paying for jobs you cannot reach." },
      { title: "Tyre-kickers", text: "Homeowner status and project scope are confirmed before delivery." },
      { title: "Seasonal swings", text: "Volume caps flex with your crew capacity through the year." },
    ],
    criteria: ["Homeowner confirmed", "Service area / postcode", "Project type & scope", "Urgency", "Budget range", "Preferred estimate time"],
    services: ["appointment-setting", "digital-marketing", "crm-management"],
  },
  {
    slug: "b2b-technology",
    name: "B2B & Technology",
    icon: "Briefcase",
    headline: "Decision-makers in your ICP, in meetings with your sales team.",
    intro:
      "Account-based prospecting and appointment setting for SaaS, IT services and professional-services firms, measured on meetings and pipeline, not raw contacts.",
    metaDescription:
      "B2B lead generation and appointment setting for SaaS, IT and professional services: ICP research, outbound and qualified meetings.",
    leadTypes: ["SaaS & software", "IT & managed services", "Consulting & agencies", "Financial & CPA firms", "Logistics", "Manufacturing"],
    challenges: [
      { title: "Buying committees", text: "We map the champion, economic buyer and influencers, not just one contact." },
      { title: "Deliverability", text: "Domain care and measured sending keep outreach out of spam." },
      { title: "SDR ramp time", text: "A ready-made outbound engine while you build your own team." },
    ],
    criteria: ["Industry & company size", "Role & seniority", "Tech stack / trigger", "Current solution", "Budget cycle", "Meeting accepted"],
    services: ["b2b-lead-generation", "appointment-setting", "lead-nurturing"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
