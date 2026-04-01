const sig = (label, type) => {
  const m = { intent: { bg: "#FAEEDA", color: "#854F0B" }, content: { bg: "#E6F1FB", color: "#185FA5" }, growth: { bg: "#E1F5EE", color: "#0F6E56" }, tech: { bg: "#EEEDFE", color: "#534AB7" }, risk: { bg: "#FCEBEB", color: "#A32D2D" }, momentum: { bg: "#E1F5EE", color: "#0F6E56" }, stakeholder: { bg: "#E6F1FB", color: "#185FA5" }, timing: { bg: "#FAEEDA", color: "#854F0B" }, competitive: { bg: "#EEEDFE", color: "#534AB7" }, coaching: { bg: "#FFF0E6", color: "#9C4D1A" } };
  return { label, ...(m[type] || m.intent) };
};

export const COMPANY_NAME = "Rely Home";
export const COMPANY_LOGO_LETTER = "R";
export const ROLE_LABEL = "CRO";
export const REP = { name: "Marcus Ellison", initials: "ME" };

export const TABS = ["Revenue overview", "Channel performance", "Forecast risk", "Strategic partnerships"];

export const ALL_LEADS = {
  "Revenue overview": [
    { id: 1, name: "Keller Williams National", company: "Keller Williams Realty", role: "VP Strategic Alliances", stage: "Contract", size: "$4.2M", score: 97, signals: [sig("Master franchise agreement pending", "momentum"), sig("42K+ agents nationwide", "growth"), sig("CEO-level sponsorship confirmed", "stakeholder")], message: "National rollout contract in final legal review. Keller Williams wants Choice Home Warranty as preferred vendor across all 1,100+ market centers by Q3.", priority: "high" },
    { id: 2, name: "Lennar Corporation", company: "Lennar Homes", role: "SVP New Construction", stage: "Negotiation", size: "$3.8M", score: 94, signals: [sig("68K homes delivered annually", "growth"), sig("Builder warranty bundling RFP", "intent"), sig("Competitor displaced from SE region", "competitive")], message: "Lennar looking to bundle 2-year home warranty into every new construction close. Piloting in Florida and Texas markets first.", priority: "high" },
    { id: 3, name: "State Farm Partnership", company: "State Farm Insurance", role: "Director Home Products", stage: "Proposal", size: "$6.5M", score: 91, signals: [sig("19K+ exclusive agents", "growth"), sig("Cross-sell home warranty initiative", "intent"), sig("Q2 budget cycle alignment", "timing")], message: "State Farm exploring home warranty as add-on product for homeowners insurance policyholders. Massive distribution channel if activated.", priority: "high" },
    { id: 4, name: "RE/MAX Holdings", company: "RE/MAX International", role: "Chief Revenue Officer", stage: "Discovery", size: "$2.9M", score: 86, signals: [sig("Franchisee incentive program interest", "intent"), sig("140K+ agents globally", "growth"), sig("Current vendor contract expiring Q4", "timing")], message: "RE/MAX corporate evaluating preferred warranty partners. Current vendor relationship is underperforming on agent adoption rates.", priority: "medium" },
    { id: 5, name: "United Wholesale Mortgage", company: "UWM Holdings", role: "VP Broker Services", stage: "Proposal", size: "$2.1M", score: 88, signals: [sig("Largest wholesale lender in US", "growth"), sig("Broker value-add toolkit expansion", "intent"), sig("Tech integration via API ready", "tech")], message: "UWM wants to offer home warranty as a closing gift option for their 70K+ broker partners. API integration with their EASE platform in scope.", priority: "high" },
    { id: 6, name: "Toll Brothers Inc.", company: "Toll Brothers", role: "Director Customer Experience", stage: "Negotiation", size: "$1.8M", score: 85, signals: [sig("Luxury segment higher ASP", "growth"), sig("Premium warranty tier interest", "intent"), sig("NPS improvement initiative", "momentum")], message: "Toll Brothers luxury homebuyers expect premium coverage. Proposing a white-labeled premium tier warranty for homes $800K+.", priority: "medium" },
    { id: 7, name: "Anywhere Real Estate", company: "Anywhere RE (Coldwell Banker/Century 21)", role: "SVP Franchise Operations", stage: "Discovery", size: "$3.4M", score: 82, signals: [sig("Multi-brand franchise portfolio", "growth"), sig("Agent retention tool exploration", "intent"), sig("Consolidated vendor evaluation", "stakeholder")], message: "Anywhere RE evaluating single warranty partner across Coldwell Banker, Century 21, and Sotheby's brands. High complexity but massive scale.", priority: "medium" },
    { id: 8, name: "Mr. Cooper Group", company: "Mr. Cooper Mortgage", role: "VP Customer Lifecycle", stage: "Qualification", size: "$1.5M", score: 79, signals: [sig("4.1M servicing portfolio", "growth"), sig("Post-close cross-sell program", "intent"), sig("Data-driven targeting capability", "tech")], message: "Mr. Cooper wants to cross-sell warranty to existing mortgage servicing portfolio. Home age and claim propensity data available for targeting.", priority: "medium" },
    { id: 9, name: "PulteGroup Partnership", company: "PulteGroup", role: "Director Homeowner Services", stage: "Proposal", size: "$2.3M", score: 87, signals: [sig("26K homes annually", "growth"), sig("Builder structural warranty gap", "intent"), sig("Del Webb senior community focus", "stakeholder")], message: "PulteGroup and Del Webb communities need extended warranty beyond structural. Senior homeowners especially value comprehensive coverage.", priority: "high" },
    { id: 10, name: "Allstate Home Products", company: "Allstate Insurance", role: "Head of Adjacent Products", stage: "Discovery", size: "$5.0M", score: 80, signals: [sig("Bundled protection suite strategy", "intent"), sig("Agent cross-sell playbook", "content"), sig("Competitive response to StateFarm", "competitive")], message: "Allstate watching State Farm partnership closely. Proactively exploring similar home warranty bundling to remain competitive in home products.", priority: "medium" }
  ],
  "Channel performance": [
    { id: 11, name: "Zillow Premier Agent Program", company: "Zillow Group", role: "Director Partner Integrations", stage: "Negotiation", size: "$2.8M", score: 92, signals: [sig("200M+ monthly unique users", "growth"), sig("Post-transaction warranty placement", "intent"), sig("Digital-first buyer experience", "tech")], message: "Zillow wants to embed warranty offers in their closing flow for Premier Agent transactions. Digital placement with 1-click enrollment.", priority: "high" },
    { id: 12, name: "Realtor.com Integration", company: "Move Inc. / Realtor.com", role: "VP Marketplace Products", stage: "Proposal", size: "$1.9M", score: 85, signals: [sig("Operating agreement with NAR", "stakeholder"), sig("Homeowner dashboard integration", "tech"), sig("Renewal revenue stream", "momentum")], message: "Realtor.com building homeowner dashboard post-close. Warranty placement as anchor product with renewal revenue share model.", priority: "medium" },
    { id: 13, name: "HomeAdvisor / Angi Direct", company: "Angi Inc.", role: "SVP Partnerships", stage: "Discovery", size: "$1.4M", score: 78, signals: [sig("Service provider network overlap", "growth"), sig("Warranty-to-service funnel", "intent"), sig("Shared customer acquisition", "momentum")], message: "Angi exploring co-marketing arrangement where warranty claims route through their contractor network. Mutual customer acquisition play.", priority: "medium" },
    { id: 14, name: "eXp Realty Network", company: "eXp World Holdings", role: "Chief Growth Officer", stage: "Qualification", size: "$1.6M", score: 81, signals: [sig("89K+ agents cloud brokerage", "growth"), sig("Revenue share model alignment", "intent"), sig("Virtual-first agent engagement", "tech")], message: "eXp's cloud-based model requires digital-first warranty integration. Agent revenue share on warranty sales aligns with their model.", priority: "medium" },
    { id: 15, name: "Compass Real Estate", company: "Compass Inc.", role: "VP Platform Products", stage: "Proposal", size: "$2.2M", score: 89, signals: [sig("Premium agent base", "stakeholder"), sig("Compass Platform integration", "tech"), sig("Luxury market ASP uplift", "growth")], message: "Compass agents serve higher-value transactions. Platform integration for seamless warranty inclusion in their proprietary CRM tools.", priority: "high" },
    { id: 16, name: "Offerpad Direct Channel", company: "Offerpad Solutions", role: "Director Homeowner Services", stage: "Contract", size: "$1.1M", score: 93, signals: [sig("iBuyer warranty bundling", "intent"), sig("Renovated home coverage need", "momentum"), sig("Transaction volume scaling", "growth")], message: "Offerpad including 1-year warranty in every resale. Contract for Choice Home Warranty as exclusive provider across all markets.", priority: "high" },
    { id: 17, name: "National Association of Realtors", company: "NAR / REALTOR Benefits", role: "VP Member Programs", stage: "Discovery", size: "$3.6M", score: 83, signals: [sig("1.5M+ member base", "growth"), sig("REALTOR Benefits Program RFP", "intent"), sig("Incumbent vendor underperforming", "competitive")], message: "NAR REALTOR Benefits Program reviewing home warranty vendor. Current provider has low member engagement. Massive distribution if selected.", priority: "high" },
    { id: 18, name: "LoanDepot Mortgage Channel", company: "loanDepot", role: "SVP Consumer Direct", stage: "Qualification", size: "$1.3M", score: 76, signals: [sig("Refinance customer base", "growth"), sig("Home protection upsell at close", "intent"), sig("Digital closing integration", "tech")], message: "loanDepot refinance customers are prime warranty targets. Home age data from underwriting enables precise warranty recommendations.", priority: "low" }
  ],
  "Forecast risk": [
    { id: 19, name: "Berkshire Hathaway HS", company: "Berkshire Hathaway HomeServices", role: "COO Network Services", stage: "Stalled", size: "$2.7M", score: 65, signals: [sig("Decision delayed to Q4", "risk"), sig("Internal warranty product evaluation", "competitive"), sig("Franchisee resistance to mandates", "stakeholder")], message: "BHHS corporate exploring building their own warranty product. Franchisee pushback on mandatory vendor programs creating headwinds.", priority: "high" },
    { id: 20, name: "D.R. Horton Renewal", company: "D.R. Horton", role: "VP Purchasing", stage: "At Risk", size: "$3.1M", score: 58, signals: [sig("Procurement cost reduction mandate", "risk"), sig("Competitor undercut by 15%", "competitive"), sig("Volume commitment shortfall", "risk")], message: "D.R. Horton procurement pushing for 15% rate reduction. American Home Shield offering aggressive pricing. Volume fell 20% below commitment.", priority: "high" },
    { id: 21, name: "Opendoor Technologies", company: "Opendoor", role: "Head of Home Services", stage: "Stalled", size: "$1.8M", score: 61, signals: [sig("iBuyer volume contraction", "risk"), sig("Leadership transition underway", "stakeholder"), sig("Budget freeze through Q2", "timing")], message: "Opendoor's reduced transaction volume directly impacts warranty attachment. New Head of Home Services starting in April -- relationship reset needed.", priority: "high" },
    { id: 22, name: "Redfin Partnership", company: "Redfin Corp", role: "VP Product Partnerships", stage: "At Risk", size: "$1.4M", score: 55, signals: [sig("Agent headcount reduction", "risk"), sig("Strategic review of partnerships", "competitive"), sig("Margin pressure from market", "risk")], message: "Redfin's agent layoffs reduced warranty attachment points. Company in strategic review mode -- non-core partnerships at risk of termination.", priority: "high" },
    { id: 23, name: "Taylor Morrison Homes", company: "Taylor Morrison", role: "Director Warranty Services", stage: "Slipping", size: "$1.5M", score: 68, signals: [sig("Implementation delays Q1", "risk"), sig("IT integration backlog", "tech"), sig("Champion promoted to new role", "stakeholder")], message: "Taylor Morrison integration stalled due to IT resource constraints. Original champion moved to a different division. Need new internal sponsor.", priority: "medium" },
    { id: 24, name: "Meritage Homes Contract", company: "Meritage Homes", role: "SVP Operations", stage: "At Risk", size: "$2.0M", score: 62, signals: [sig("Annual review underperformance", "risk"), sig("Claim resolution SLA misses", "risk"), sig("Competitor demo scheduled", "competitive")], message: "Meritage escalated SLA misses on claim resolution times. Operations team has invited competitor for demo. Exec intervention needed immediately.", priority: "high" },
    { id: 25, name: "Rocket Mortgage Channel", company: "Rocket Companies", role: "Director Strategic Partners", stage: "Stalled", size: "$2.4M", score: 64, signals: [sig("Refi volume collapse", "risk"), sig("Partnership ROI review", "timing"), sig("Purchase market pivot", "momentum")], message: "Rocket's refi volume down 60%. Warranty cross-sell program built on refi flow underperforming. Need to pivot to purchase mortgage channel.", priority: "medium" },
    { id: 26, name: "Century Communities", company: "Century Communities", role: "VP Homeowner Experience", stage: "Slipping", size: "$1.2M", score: 70, signals: [sig("Contract renewal in 60 days", "timing"), sig("Price sensitivity increasing", "risk"), sig("Positive NPS from homeowners", "momentum")], message: "Century Communities renewal coming up. Procurement pushing for competitive bid process despite strong homeowner satisfaction scores.", priority: "medium" }
  ],
  "Strategic partnerships": [
    { id: 27, name: "Amazon Home Services", company: "Amazon", role: "Director Home & Living", stage: "Exploration", size: "$8.0M", score: 75, signals: [sig("Home services marketplace expansion", "growth"), sig("1-click warranty enrollment", "tech"), sig("Massive customer reach", "momentum")], message: "Amazon exploring home warranty as part of Home Services expansion. 1-click enrollment for Prime members. Transformational if executed.", priority: "high" },
    { id: 28, name: "Progressive Insurance Bundle", company: "Progressive Corporation", role: "VP Home Products", stage: "Discovery", size: "$4.5M", score: 77, signals: [sig("Home + auto + warranty bundle", "intent"), sig("Direct-to-consumer digital", "tech"), sig("Brand affinity for protection", "content")], message: "Progressive interested in adding home warranty to their home insurance bundle. Direct-to-consumer digital enrollment via Flo campaigns.", priority: "high" },
    { id: 29, name: "Home Depot Pro Services", company: "The Home Depot", role: "SVP Pro & Services", stage: "Exploration", size: "$5.2M", score: 72, signals: [sig("Pro contractor referral network", "growth"), sig("In-store warranty kiosk concept", "intent"), sig("Installation services synergy", "momentum")], message: "Home Depot exploring warranty sales through Pro desk and installation services. Warranty as upsell on major appliance and HVAC purchases.", priority: "medium" },
    { id: 30, name: "USAA Member Benefits", company: "USAA", role: "Director Member Products", stage: "Proposal", size: "$3.2M", score: 84, signals: [sig("Military family home transitions", "intent"), sig("PCS move warranty attachment", "timing"), sig("13M+ member base", "growth")], message: "USAA members relocate frequently via PCS orders. Home warranty attached to every home purchase through USAA's real estate program.", priority: "high" },
    { id: 31, name: "Wayfair Home Protection", company: "Wayfair", role: "VP Customer Experience", stage: "Exploration", size: "$2.0M", score: 70, signals: [sig("Extended protection plan evolution", "intent"), sig("Furniture/appliance buyer base", "growth"), sig("Post-purchase warranty upsell", "tech")], message: "Wayfair looking to evolve their extended protection plans into full home warranty for high-value customers. Data-driven targeting opportunity.", priority: "medium" },
    { id: 32, name: "Veterans United Mortgage", company: "Veterans United Home Loans", role: "VP Borrower Experience", stage: "Negotiation", size: "$1.7M", score: 86, signals: [sig("VA loan specialization", "stakeholder"), sig("First-time homebuyer focus", "intent"), sig("Closing gift warranty program", "momentum")], message: "Veterans United wants to include home warranty as closing gift for all VA loan borrowers. Strong alignment with first-time buyer protection needs.", priority: "high" },
    { id: 33, name: "Lowe's Installation Services", company: "Lowe's Companies", role: "Director Home Services", stage: "Discovery", size: "$3.8M", score: 73, signals: [sig("Installation warranty gap", "intent"), sig("Contractor network leverage", "growth"), sig("Competitive response to HD", "competitive")], message: "Lowe's tracking Home Depot partnership interest closely. Installation services team sees warranty as natural extension of HVAC and appliance installs.", priority: "medium" },
    { id: 34, name: "Trulia / Zillow Rentals", company: "Zillow Group (Rentals)", role: "GM Rentals Marketplace", stage: "Exploration", size: "$1.5M", score: 68, signals: [sig("Landlord warranty product", "intent"), sig("Rental property coverage gap", "growth"), sig("Property manager channel", "stakeholder")], message: "Zillow Rentals exploring landlord home warranty product for rental property owners. Property manager channel as distribution partner.", priority: "low" }
  ]
};

export const CHAT_RESPONSES = {
  revenue_forecast: "Q1 closed at $22.4M against $24M target (93.3% attainment). Real estate channel contributed $12.1M, builder channel $6.8M, insurance partnerships $3.5M. Q2 pipeline sits at $38.2M with 62% weighted coverage. The State Farm and Keller Williams deals ($10.7M combined) are critical for H1 target of $48M. Recommend accelerating Lennar and PulteGroup to close gap.",
  channel_mix: "Channel breakdown YTD: Real Estate Partnerships 54% ($12.1M), New Construction/Builders 30% ($6.8M), Insurance Cross-sell 16% ($3.5M). Real estate outperforming plan by 8%. Builder channel down 12% due to housing starts decline. Insurance channel is newest but growing fastest at 340% YoY. Digital direct-to-consumer emerging as potential 4th channel via Zillow and Realtor.com integrations.",
  at_risk_partnerships: "Four partnerships flagged at-risk totaling $8.5M: D.R. Horton ($3.1M) facing competitor pricing pressure, Redfin ($1.4M) in strategic review, Meritage Homes ($2.0M) escalating SLA concerns, and Opendoor ($1.8M) in budget freeze. D.R. Horton is most urgent -- competitor demo scheduled next week. Recommend CEO-to-CEO call for Meritage and revised volume terms for D.R. Horton.",
  growth_strategy: "Three growth vectors for FY26: (1) Insurance carrier partnerships -- State Farm, Progressive, and Allstate represent $16M TAM and legitimate new channel. (2) Marketplace integrations -- Zillow, Realtor.com, Amazon represent digital-first distribution at scale. (3) Builder premiumization -- Toll Brothers-style premium warranty tiers increase ASP by 45%. Combined addressable opportunity is $52M incremental by FY27."
};

export const WEEKLY_DATA = [
  { week: "W1", value: 1850000 },
  { week: "W2", value: 2100000 },
  { week: "W3", value: 1920000 },
  { week: "W4", value: 2340000 },
  { week: "W5", value: 2050000 },
  { week: "W6", value: 2580000 },
  { week: "W7", value: 2210000 },
  { week: "W8", value: 2470000 },
  { week: "W9", value: 2150000 },
  { week: "W10", value: 2680000 },
  { week: "W11", value: 2390000 },
  { week: "W12", value: 2810000 }
];

export const PIPELINE_DATA = [
  { stage: "Exploration", value: 22500000 },
  { stage: "Discovery", value: 18200000 },
  { stage: "Qualification", value: 8400000 },
  { stage: "Proposal", value: 14600000 },
  { stage: "Negotiation", value: 9800000 },
  { stage: "Contract", value: 5300000 }
];

export const CHAT_SUGGESTIONS = ["Revenue forecast", "Channel mix", "At-risk partnerships", "Growth strategy"];

export const FUNNEL_DATA = [
  { stage: "Partner Identified", value: 320 },
  { stage: "Initial Outreach", value: 210 },
  { stage: "Discovery Meeting", value: 145 },
  { stage: "Proposal Sent", value: 88 },
  { stage: "Negotiation", value: 52 },
  { stage: "Contract Signed", value: 31 }
];

export const TOP_TEMPLATES = [
  { id: 1, name: "CRO QBR Executive Summary", description: "Quarterly business review template with revenue, channel mix, and strategic partnership updates for board presentation" },
  { id: 2, name: "Partnership ROI Analysis", description: "Template for calculating revenue per partner agent, warranty attachment rates, and channel profitability" },
  { id: 3, name: "Competitive Displacement Playbook", description: "Framework for winning deals against American Home Shield, First American, and Old Republic" },
  { id: 4, name: "Insurance Channel Launch Plan", description: "Go-to-market template for activating insurance carrier agent networks as warranty distribution channels" }
];
