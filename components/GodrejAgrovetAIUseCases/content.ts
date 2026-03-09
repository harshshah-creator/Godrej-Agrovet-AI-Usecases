export type UseCaseKpi = {
  metric: string;
  target: string;
  impact: string;
  timeframe: string;
};

export type UseCase = {
  id: number;
  rank: string;
  title: string;
  vertical: string;
  verticalColor: string;
  revenueShare: string;
  problem: string;
  solution: string;
  kpis: UseCaseKpi[];
  effort: "Low-Medium" | "Medium" | "Medium-High" | "High";
  impactScore: number;
  pilotScope: string;
  buildScope: string;
};

export const updatedOn = "March 2026";

export const useCases: UseCase[] = [
  {
    id: 1,
    rank: "01",
    title: "AI Feed Formulation Optimizer",
    vertical: "Animal Feed",
    verticalColor: "#D97745",
    revenueShare: "48.5%",
    problem:
      "Feed recipes are often reviewed manually while ingredient prices change every day. That makes it hard to rebalance cost, nutrition, plant constraints, and supplier availability fast enough.",
    solution:
      "Build an optimization engine that recommends the best recipe for each feed line each day. It would combine ingredient prices, nutrition rules, plant limits, and past batch performance to suggest the lowest-cost formula that still meets quality and animal performance targets.",
    kpis: [
      {
        metric: "Feed cost reduction",
        target: "3-5%",
        impact: "INR 130-220 crore annual savings potential",
        timeframe: "6 months",
      },
      {
        metric: "Feed conversion ratio",
        target: "5-8% improvement",
        impact: "Better farmer outcomes and stronger loyalty",
        timeframe: "9 months",
      },
      {
        metric: "Recipe turnaround time",
        target: "2 days to 10 minutes",
        impact: "Faster response to price volatility",
        timeframe: "3 months",
      },
      {
        metric: "Ingredient waste",
        target: "15-20% reduction",
        impact: "Better procurement and plant efficiency",
        timeframe: "6 months",
      },
    ],
    effort: "Medium",
    impactScore: 10,
    pilotScope: "One large feed plant with one central nutrition team and one procurement team.",
    buildScope:
      "Optimization engine, pricing data connector, formulation cockpit, supplier availability view, and ERP integration.",
  },
  {
    id: 2,
    rank: "02",
    title: "Farmer Intelligence Platform",
    vertical: "Crop Protection",
    verticalColor: "#2E8B57",
    revenueShare: "15.5%",
    problem:
      "Farmer interactions still depend too much on manual distributor and field engagement. There is no strong digital loop for issue reporting, advisory follow-up, product recommendations, or farmer-level insight.",
    solution:
      "Create a mobile and WhatsApp-based platform where farmers and field teams can report crop issues, get image-based disease guidance, receive weather-linked spray reminders, and reorder inputs. The same platform should help Godrej Agrovet understand farmer needs and improve service quality over time.",
    kpis: [
      {
        metric: "Farmer adoption",
        target: "50,000 farmers in year one",
        impact: "A stronger direct digital relationship",
        timeframe: "12 months",
      },
      {
        metric: "Disease triage accuracy",
        target: ">90% on priority cases",
        impact: "Higher trust and repeat usage",
        timeframe: "6 months",
      },
      {
        metric: "Recommendation conversion",
        target: "15-20% uplift",
        impact: "Higher sell-through and cross-sell",
        timeframe: "9 months",
      },
      {
        metric: "Farmer retention",
        target: "20-25% improvement",
        impact: "Stronger long-term distribution moat",
        timeframe: "12 months",
      },
    ],
    effort: "High",
    impactScore: 9,
    pilotScope: "One state, one crop cluster, and one tightly managed distributor network.",
    buildScope:
      "Mobile app, WhatsApp workflow, image diagnosis, advisory engine, farmer profile, and ordering layer.",
  },
  {
    id: 3,
    rank: "03",
    title: "Dairy Supply Chain AI",
    vertical: "Dairy",
    verticalColor: "#2F6FAE",
    revenueShare: "14.2%",
    problem:
      "Dairy margins are affected by low direct procurement, demand misses, route inefficiency, and cold-chain spoilage. Teams often react after the loss has already happened.",
    solution:
      "Build a regional control system that connects milk collection, chilling, route planning, demand forecasting, and margin tracking. This would help teams increase direct procurement, reduce spoilage, and plan supply closer to actual market demand.",
    kpis: [
      {
        metric: "Direct procurement ratio",
        target: "20% to 40%",
        impact: "INR 3-5 per litre margin improvement",
        timeframe: "18 months",
      },
      {
        metric: "Cold-chain spoilage",
        target: "30-40% reduction",
        impact: "INR 15-20 crore waste reduction potential",
        timeframe: "6 months",
      },
      {
        metric: "Demand forecast accuracy",
        target: ">85%",
        impact: "Lower stockouts and lower overproduction",
        timeframe: "9 months",
      },
      {
        metric: "Route efficiency",
        target: "20% fewer kilometres",
        impact: "Fuel and time savings",
        timeframe: "6 months",
      },
    ],
    effort: "High",
    impactScore: 9,
    pilotScope: "One Creamline region with procurement, chilling, dispatch, and retail demand in one loop.",
    buildScope:
      "Demand forecasting, route planning, cold-chain alerts, procurement tracking, and regional margin dashboard.",
  },
  {
    id: 4,
    rank: "04",
    title: "Oil Palm Plantation Intelligence Platform",
    vertical: "Oil Palm",
    verticalColor: "#7A57B2",
    revenueShare: "12.6%",
    problem:
      "Yield estimates, fertilizer decisions, pest response, and harvest timing still depend too much on manual planning. Field data exists, but it is not turned into simple day-to-day decisions quickly enough.",
    solution:
      "Create a plantation intelligence platform that combines satellite views, drone observations, field records, and soil or weather signals into simple recommendations for yield forecasting, fertilizer planning, pest alerts, and harvest timing.",
    kpis: [
      {
        metric: "Yield prediction accuracy",
        target: ">90% at block level",
        impact: "Better planning and more reliable farmer payouts",
        timeframe: "12 months",
      },
      {
        metric: "Fertilizer cost optimization",
        target: "15-25% reduction",
        impact: "INR 8-15 crore input saving potential",
        timeframe: "9 months",
      },
      {
        metric: "Pest detection lead time",
        target: "7-day early warning",
        impact: "Lower crop loss",
        timeframe: "6 months",
      },
      {
        metric: "Fresh fruit bunch recovery",
        target: "5-8% improvement",
        impact: "Better oil extraction economics",
        timeframe: "12 months",
      },
    ],
    effort: "High",
    impactScore: 8,
    pilotScope: "One Andhra Pradesh cluster using existing field and remote-sensing data.",
    buildScope:
      "Field intelligence dashboard, yield model, pest alert layer, nutrient planning workflow, and extension team app.",
  },
  {
    id: 5,
    rank: "05",
    title: "Predictive Poultry and Livestock Health",
    vertical: "Animal Feed + Poultry",
    verticalColor: "#C84C4C",
    revenueShare: "48.5% + poultry ecosystem",
    problem:
      "Disease and stress are often detected too late, after performance has already dropped or mortality has started. Manual inspection alone does not scale well in high-intensity farm environments.",
    solution:
      "Use cameras and farm sensors to monitor movement, feeding behaviour, weight patterns, temperature, humidity, and air quality. The system would flag early signs of health risk so farm teams can step in sooner.",
    kpis: [
      {
        metric: "Mortality rate reduction",
        target: "20-30%",
        impact: "INR 40-60 crore loss prevention potential",
        timeframe: "12 months",
      },
      {
        metric: "Disease detection lead time",
        target: "48-72 hours earlier",
        impact: "Faster treatment and lower spread",
        timeframe: "9 months",
      },
      {
        metric: "Weight estimation accuracy",
        target: "+/- 3%",
        impact: "Better harvest timing",
        timeframe: "6 months",
      },
      {
        metric: "Manual inspection effort",
        target: "40% reduction",
        impact: "Lower supervision cost",
        timeframe: "6 months",
      },
    ],
    effort: "Medium-High",
    impactScore: 8,
    pilotScope: "Two to three closely monitored poultry or livestock sites with clean operating data.",
    buildScope:
      "Camera analytics, farm sensor layer, alert engine, mobile alert workflow, and performance dashboard.",
  },
  {
    id: 6,
    rank: "06",
    title: "Intelligent Sales Force Automation",
    vertical: "Cross-Vertical",
    verticalColor: "#8A5A44",
    revenueShare: "100%",
    problem:
      "Sales teams still spend too much time deciding where to go, who to visit, and what issue to prioritize. That leads to wasted visits, missed reorders, and uneven market coverage.",
    solution:
      "Give sales reps and managers a simple mobile assistant that tells them which distributor or outlet to visit next, where stockout risk is rising, and which accounts need attention first. It should also use order patterns and field inputs to improve planning and follow-up.",
    kpis: [
      {
        metric: "Sales rep productivity",
        target: "20-30% more effective visits",
        impact: "Higher revenue per rep",
        timeframe: "6 months",
      },
      {
        metric: "Distributor reorder prediction",
        target: ">80% accuracy",
        impact: "Lower stockouts at dealer level",
        timeframe: "9 months",
      },
      {
        metric: "Outlet activation",
        target: "15% increase",
        impact: "Broader market coverage",
        timeframe: "12 months",
      },
      {
        metric: "Field response speed",
        target: "Same-week follow-up",
        impact: "Better service for distributors and farmers",
        timeframe: "6 months",
      },
    ],
    effort: "Medium",
    impactScore: 7,
    pilotScope: "One zone and one business line with repeat-heavy distributor coverage.",
    buildScope:
      "Rep planning app, reorder prediction, account prioritization engine, territory dashboard, and manager review workflow.",
  },
  {
    id: 7,
    rank: "07",
    title: "Manufacturing and Quality AI",
    vertical: "Cross-Vertical",
    verticalColor: "#7A7A7A",
    revenueShare: "100%",
    problem:
      "Plants collect a lot of machine and process data, but teams still discover breakdowns, quality drift, and energy waste too late. That means avoidable downtime, rework, and slower batch release.",
    solution:
      "Use live plant data to warn teams before breakdowns, predict likely quality issues earlier in the process, and highlight avoidable energy waste on critical lines. Start with one line or one asset family and scale from there.",
    kpis: [
      {
        metric: "Unplanned downtime",
        target: "30-40% reduction",
        impact: "INR 20-30 crore production recovery potential",
        timeframe: "9 months",
      },
      {
        metric: "First-pass quality",
        target: "92% to 97%+",
        impact: "Lower rework and waste",
        timeframe: "12 months",
      },
      {
        metric: "Energy cost per ton",
        target: "8-12% reduction",
        impact: "Lower cost and stronger sustainability performance",
        timeframe: "6 months",
      },
      {
        metric: "Testing turnaround time",
        target: "Hours to near real time",
        impact: "Faster batch release",
        timeframe: "9 months",
      },
    ],
    effort: "Medium-High",
    impactScore: 7,
    pilotScope: "One feed plant and one dairy processing unit, each with one narrow use case first.",
    buildScope:
      "Machine alerts, process-quality prediction, energy monitoring, operator action prompts, and plant-level dashboard.",
  },
  {
    id: 8,
    rank: "08",
    title: "Aqua Feed Precision Nutrition",
    vertical: "Aqua Feed",
    verticalColor: "#1F9FB5",
    revenueShare: "Part of Animal Feed",
    problem:
      "Shrimp and fish farmers face daily water-quality changes, but feeding decisions are still largely generic. That leads to feed waste, slower growth, and higher mortality risk.",
    solution:
      "Build a pond-level advisory system that uses water-quality readings and farm conditions to suggest daily feed quantity, feeding schedule, and early risk alerts. The goal is to help farmers make better decisions every day, not only at harvest.",
    kpis: [
      {
        metric: "Feed conversion ratio",
        target: "10-15% improvement",
        impact: "Major cost saving for farmers",
        timeframe: "12 months",
      },
      {
        metric: "Survival rate",
        target: "8-12% improvement",
        impact: "Higher farmer profitability and loyalty",
        timeframe: "9 months",
      },
      {
        metric: "Advisory engagement",
        target: "70%+ daily active usage",
        impact: "Better farmer stickiness and data capture",
        timeframe: "6 months",
      },
      {
        metric: "Water risk alerts",
        target: "4-hour advance warning",
        impact: "Lower chance of sudden pond loss",
        timeframe: "3 months",
      },
    ],
    effort: "Medium",
    impactScore: 7,
    pilotScope: "Fifty ponds in one shrimp-farming belt with one species focus.",
    buildScope:
      "Water-quality data layer, pond advisory engine, farmer app, alert workflow, and farm performance dashboard.",
  },
  {
    id: 9,
    rank: "09",
    title: "GenAI Knowledge Hub and Copilots",
    vertical: "Enterprise-Wide",
    verticalColor: "#9A9C2A",
    revenueShare: "100%",
    problem:
      "Important knowledge sits in documents, emails, and a few experienced people. That slows onboarding, decision-making, compliance response, and reuse of best practices across businesses.",
    solution:
      "Create a secure internal knowledge assistant built on approved documents, SOPs, formulation notes, regulatory material, and agronomy playbooks. Each team would get a role-specific assistant so the answers are relevant and easy to use.",
    kpis: [
      {
        metric: "Employee productivity",
        target: "15-25% time saved",
        impact: "Faster decisions across teams",
        timeframe: "3 months",
      },
      {
        metric: "Sales ramp time",
        target: "50% faster onboarding",
        impact: "Quicker territory productivity",
        timeframe: "6 months",
      },
      {
        metric: "Compliance query resolution",
        target: "80% self-serve",
        impact: "Lower load on legal and regulatory teams",
        timeframe: "6 months",
      },
      {
        metric: "Knowledge reuse",
        target: "Cross-team reuse tracked monthly",
        impact: "Faster transfer of best practices",
        timeframe: "9 months",
      },
    ],
    effort: "Low-Medium",
    impactScore: 6,
    pilotScope: "Start with Crop Protection R&D, technical support, and one field-facing team.",
    buildScope:
      "Secure knowledge base, role-based copilots, search and answer layer, document controls, and usage analytics.",
  },
  {
    id: 10,
    rank: "10",
    title: "Commodity Procurement and Supplier Risk AI",
    vertical: "Cross-Vertical",
    verticalColor: "#5D6B78",
    revenueShare: "100%",
    problem:
      "Buying teams react to price swings and supplier issues after they hit cost or service levels. That increases emergency purchases, price variance, and supply risk across businesses.",
    solution:
      "Build a buying support system that tracks commodity movement, flags supplier risk, and recommends where contracts, spot buys, or inventory buffers need attention. The goal is better decision support, not black-box buying.",
    kpis: [
      {
        metric: "Emergency spot buys",
        target: "15-20% reduction",
        impact: "Cleaner buying discipline",
        timeframe: "6 months",
      },
      {
        metric: "Purchase price variance",
        target: "3-5% reduction",
        impact: "Hard savings at scale",
        timeframe: "9 months",
      },
      {
        metric: "Supplier reliability",
        target: "5-8 point improvement",
        impact: "Better continuity of supply",
        timeframe: "9 months",
      },
      {
        metric: "Planning confidence",
        target: "Weekly forward risk view",
        impact: "Fewer reactive decisions",
        timeframe: "3 months",
      },
    ],
    effort: "Medium",
    impactScore: 7,
    pilotScope: "Two volatile buying categories and a small supplier set before wider rollout.",
    buildScope:
      "Commodity view, supplier risk alerts, buying recommendation workflow, and ERP or planning integration.",
  },
  {
    id: 11,
    rank: "11",
    title: "Farmer Sustainability and Traceability Passport",
    vertical: "Cross-Vertical",
    verticalColor: "#4E7D5B",
    revenueShare: "Multi-business",
    problem:
      "Farmer support, sustainability data, and traceability records are often scattered across programs. That makes it hard to target the right support, track progress clearly, or build premium traceable supply models over time.",
    solution:
      "Create a digital passport for each farmer or farmer group that tracks practices, advisory history, traceability milestones, and progress on input efficiency or sustainability goals. This would make farmer support more targeted and traceability more usable.",
    kpis: [
      {
        metric: "Traceable participating volume",
        target: "20-30% increase",
        impact: "Better supply assurance and reporting",
        timeframe: "12 months",
      },
      {
        metric: "Input or water efficiency",
        target: "10-15% improvement",
        impact: "Better farm economics",
        timeframe: "9 months",
      },
      {
        metric: "Farmer income uplift",
        target: "5-10%",
        impact: "More visible farmer value creation",
        timeframe: "12 months",
      },
      {
        metric: "Program targeting accuracy",
        target: "Higher precision by cohort",
        impact: "Better use of field and sustainability budgets",
        timeframe: "6 months",
      },
    ],
    effort: "Medium-High",
    impactScore: 7,
    pilotScope: "One defined farmer cohort in oil palm or dairy with a clear benefit design.",
    buildScope:
      "Farmer passport, traceability record, cohort scoring, advisory history, and field team workflow.",
  },
  {
    id: 12,
    rank: "12",
    title: "Pet Feed D2C Digital Platform",
    vertical: "Pet Feed",
    verticalColor: "#D370A9",
    revenueShare: "New vertical",
    problem:
      "If pet food becomes a growth business, the market will expect strong digital discovery, repeat purchase, and personalized nutrition guidance from day one. Without that layer, growth becomes slower and more expensive.",
    solution:
      "Build a digital storefront and subscription platform for pet feed, supported by a simple pet profile, personalized feeding guidance, and repeat order journeys. This would help the business launch with a stronger consumer relationship instead of relying only on generic commerce channels.",
    kpis: [
      {
        metric: "D2C revenue",
        target: "INR 25-50 crore in year one",
        impact: "Higher-margin new revenue stream",
        timeframe: "12 months",
      },
      {
        metric: "Subscription retention",
        target: ">70% month-on-month",
        impact: "Stronger recurring revenue base",
        timeframe: "9 months",
      },
      {
        metric: "Customer acquisition cost",
        target: "30% below category average",
        impact: "More efficient market entry",
        timeframe: "6 months",
      },
      {
        metric: "Profile completion",
        target: "60% of users",
        impact: "Better personalization and repeat conversion",
        timeframe: "6 months",
      },
    ],
    effort: "Medium",
    impactScore: 6,
    pilotScope: "Digital-first launch in three metro markets with one product range first.",
    buildScope:
      "Storefront, subscription engine, pet profile, feeding guidance, CRM journeys, and analytics stack.",
  },
];
