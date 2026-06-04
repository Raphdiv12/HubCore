export type SolutionFeature = {
  title: string;
  body: string;
};

export type OutcomeMetric = {
  metric: string;
  result: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  tags: string[];
  heroImage: string;
  secondaryImage?: string;
  insight: string;
  insightSubtext: string;
  problem: string;
  problemDetail: string;
  solution: string;
  solutionFeatures: SolutionFeature[];
  outcome: string;
  outcomeDetail: string;
  outcomes: OutcomeMetric[];
  isLive: boolean;
  featured: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kukuchow",
    title: "KukuChow",
    category: "Campus Commerce",
    year: "2024",
    tagline: "Replacing fragmented WhatsApp-based campus ordering with a structured commerce platform for Nigerian universities.",
    description:
      "Campus food delivery in Lagos was running on chaotic group chats and trust. Orders got lost, POS machines failed, and vendors had zero visibility. We built the infrastructure that made it legible.",
    tags: ["UX Architecture", "System Design", "Fund Management", "Next.js"],
    heroImage: "/kukuchow-naija.png",
    secondaryImage: "/kukuchow-naija.png",
    insight:
      "Commerce isn't just about listings. It's about building trust and clarity between the buyer and the vendor.",
    insightSubtext:
      "The solution wasn't a marketplace. It was a trust infrastructure — a structured system that made every transaction legible to both parties.",
    problem:
      "Campus commerce was heavily fragmented. Students and vendors relied on disjointed communication channels — primarily WhatsApp — to handle orders.",
    problemDetail:
      "This led to lost requests, delayed payments, and significant operational friction when tracking fund management across different vendors. The core tension: high transaction volume, zero structural support. Every order was a manual negotiation. Every payment was a trust exercise. The system was invisible — and that invisibility was costing everyone.",
    solution:
      "We designed a centralized platform that unifies product discovery, order management, and secure fund transfers. By creating a dedicated ecosystem, we removed the cognitive load from both students and vendors.",
    solutionFeatures: [
      {
        title: "Unified Ordering",
        body: "A seamless checkout flow that integrates directly with vendor inventory, eliminating double-handling.",
      },
      {
        title: "Fund Management",
        body: "Transparent ledger for students to track spending and vendors to manage payouts with full auditability.",
      },
      {
        title: "Vendor Dashboard",
        body: "A clear, low-friction interface for vendors to manage their catalogue, orders, and earnings in one place.",
      },
      {
        title: "Order Status Engine",
        body: "Real-time status updates eliminated the need for WhatsApp follow-ups and reduced support requests.",
      },
    ],
    outcome:
      "The KukuChow platform transformed the campus commerce experience. Order dispute rates dropped significantly, while vendors reported higher operational efficiency and faster access to funds.",
    outcomeDetail:
      "The system proved that structured workflows directly correlate with user satisfaction and revenue growth. When trust is baked into the architecture, commerce becomes effortless — for both sides of the transaction.",
    outcomes: [
      { metric: "Order disputes", result: "Reduced by ~70%" },
      { metric: "Vendor payout speed", result: "3× faster" },
      { metric: "Student reorder rate", result: "Increased by 45%" },
    ],
    isLive: true,
    featured: true,
  },
  {
    slug: "shyra-collection",
    title: "Shyra Collection",
    category: "Fashion Wholesale",
    year: "2024",
    tagline: "Rebuilding product discovery and ordering flow for a Lagos-based fashion wholesale distributor.",
    description:
      "Wholesale fashion doesn't have the luxury of slow browsing. Buyers need to evaluate, decide, and commit fast. The existing flow was costing Shyra thousands of Naira in lost orders every day.",
    tags: ["E-commerce", "Catalogue Design", "Conversion UX", "Shopify"],
    heroImage: "/shyra-fashion.png",
    secondaryImage: "/shyra-fashion.png",
    insight:
      "Wholesale buyers don't browse. They audit. The system must match how they actually make decisions.",
    insightSubtext:
      "Restructuring the catalogue around buyer intent — not seller categories — unlocked a 38% increase in session-to-order conversion.",
    problem:
      "Shyra's catalogue was structured for the seller's inventory logic, not the buyer's decision-making process.",
    problemDetail:
      "Buyers had to navigate through irrelevant categories to find high-demand items. The checkout process had friction points that caused drop-off at the last step — a fatal flaw in wholesale where order sizes are large.",
    solution:
      "We restructured the entire catalogue architecture around buyer intent signals, implemented a fast-path ordering flow, and redesigned the checkout to reduce cognitive load at the point of commitment.",
    solutionFeatures: [
      {
        title: "Buyer-intent Catalogue",
        body: "Products organized by demand patterns and purchase frequency rather than inventory categories.",
      },
      {
        title: "Fast-path Ordering",
        body: "A streamlined flow that lets returning buyers reorder with minimal friction.",
      },
      {
        title: "Bulk Order UX",
        body: "Clear quantity controls and running totals that match how wholesale buyers think about orders.",
      },
      {
        title: "Mobile-first Checkout",
        body: "Rebuilt for the reality that most buyers evaluate products on mobile before committing.",
      },
    ],
    outcome:
      "Shyra's session-to-order conversion increased by 38% within the first month post-launch.",
    outcomeDetail:
      "Cart abandonment at checkout dropped by 52%. The restructured catalogue reduced time-to-purchase by an average of 4 minutes per session.",
    outcomes: [
      { metric: "Conversion rate", result: "+38%" },
      { metric: "Cart abandonment", result: "−52%" },
      { metric: "Time to purchase", result: "−4 min avg" },
    ],
    isLive: false,
    featured: false,
  },
  {
    slug: "real-estate",
    title: "Real Estate Platform",
    category: "PropTech",
    year: "2025",
    tagline: "Structuring property display to build trust and eliminate fraud in the Nigerian PropTech market.",
    description:
      "Property searches in Lagos (Lekki, Ikoyi, Yaba) are plagued by distrust. Listings are incomplete, photos are misleading, and pricing is opaque. We built a system designed to earn belief.",
    tags: ["Trust Design", "Search UX", "Information Architecture", "React"],
    heroImage: "/realestate-naira.png",
    secondaryImage: "/realestate-naira.png",
    insight:
      "In a low-trust market, clarity is the product. Every data point visible is a barrier to fraud.",
    insightSubtext:
      "The interface needed to do two jobs simultaneously: present properties clearly and signal credibility at every touchpoint.",
    problem:
      "Nigerian property platforms suffer from a fundamental trust deficit. Listings lack complete information, photos are often stock images, and pricing rarely reflects reality.",
    problemDetail:
      "This creates a friction-heavy research process where buyers spend hours cross-referencing multiple sources before making any contact. The platform's conversion from listing view to agent contact was below 3%.",
    solution:
      "We redesigned the property display system around a trust hierarchy — ensuring that the most credibility-signaling information (verified photos, price history, agent credentials) was foregrounded in every listing view.",
    solutionFeatures: [
      {
        title: "Verified Listing Badges",
        body: "Visual trust indicators on listings that have passed verification, reducing fraud-associated drop-off.",
      },
      {
        title: "Price Transparency Layer",
        body: "Historical pricing data and neighborhood benchmarks displayed alongside each listing.",
      },
      {
        title: "Agent Credibility Profiles",
        body: "Agent cards showing verified transaction history, ratings, and response time — not just a headshot.",
      },
      {
        title: "Search Intent Filters",
        body: "Filters built around buyer decision criteria: commute time, school districts, flood zone data.",
      },
    ],
    outcome:
      "Listing-to-contact conversion increased from 2.8% to 7.4% — a 164% improvement — within 6 weeks of launch.",
    outcomeDetail:
      "Average session duration increased by 2.3 minutes as buyers engaged more deeply with listing content rather than bouncing to competitor sites.",
    outcomes: [
      { metric: "Listing-to-contact CVR", result: "+164%" },
      { metric: "Session duration", result: "+2.3 min" },
      { metric: "Bounce rate", result: "−41%" },
    ],
    isLive: false,
    featured: false,
  },
  {
    slug: "prihub",
    title: "Prihub",
    category: "AI / Fintech",
    year: "2025",
    tagline: "Designing the human interface for AI-driven fraud detection — making the machine legible for Nigerian fintechs.",
    description:
      "Prihub's fraud detection engine was generating signal from thousands of local transactions. The interface was burying it. Analysts were making critical risk decisions on data they couldn't fully read.",
    tags: ["AI UX", "Data Visualization", "Fintech", "Next.js"],
    heroImage: "/prihub-tech.png",
    secondaryImage: "/prihub-tech.png",
    insight:
      "An AI system is only as useful as the interface through which humans interpret it. Accuracy without clarity is just expensive noise.",
    insightSubtext:
      "The redesign prioritized decision support over data display — every element serves the analyst's next action.",
    problem:
      "Prihub's fraud detection engine had high accuracy but low adoption. Analysts trusted their gut over the system because the outputs were dense, context-free, and presented in ways that didn't match how investigators actually work.",
    problemDetail:
      "The dashboard displayed raw confidence scores without behavioral context, used color coding that created alert fatigue, and buried the most critical flags in tables that required horizontal scrolling. Analysts were spending 40% of their investigation time reformatting data exports.",
    solution:
      "We rebuilt the analyst interface around the investigation workflow — not the data schema. Every screen state answers: 'What does the analyst need to decide right now?'",
    solutionFeatures: [
      {
        title: "Decision-first Layouts",
        body: "Each fraud case view surfaced the three highest-signal indicators immediately, above the fold.",
      },
      {
        title: "Behavioral Context Panels",
        body: "AI confidence scores paired with the behavioral patterns that generated them — eliminating black-box distrust.",
      },
      {
        title: "Alert Triage System",
        body: "A prioritized queue replacing the flat table — analysts work top-to-bottom without needing to sort.",
      },
      {
        title: "Investigation Timeline",
        body: "A chronological event view that lets analysts reconstruct fraud patterns visually, not through data tables.",
      },
    ],
    outcome:
      "Analyst investigation time per case dropped from 22 minutes to 11 minutes. System adoption rate increased from 34% to 89%.",
    outcomeDetail:
      "False positive review workload decreased by 31% as analysts became more confident distinguishing signal from noise. The interface became the product.",
    outcomes: [
      { metric: "Investigation time per case", result: "−50%" },
      { metric: "System adoption rate", result: "34% → 89%" },
      { metric: "False positive reviews", result: "−31%" },
    ],
    isLive: false,
    featured: false,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getFeaturedCaseStudy(): CaseStudy {
  return caseStudies.find((cs) => cs.featured) ?? caseStudies[0];
}
