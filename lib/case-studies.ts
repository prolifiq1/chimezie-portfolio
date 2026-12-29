export type CaseStudy = {
  slug: string;
  company: string;
  role: string;
  period: string;
  location: string;
  category: string;
  tagline: string;
  summary: string;
  color: string;
  accentHex: string;
  heroImage?: string;
  heroImages?: string[];
  heroDesktopImage?: string;
  heroMockupImage?: string;
  /** 16:10 image for cards that link to this case study */
  thumbnail: string;
  mobileApp?: boolean;
  liveUrl?: string;
  logo?: string;

  // Metadata bar
  tools: string[];
  platform: string[];

  // Sections
  challenge: {
    headline: string;
    body: string[];
    image?: string;
  };
  research: {
    headline: string;
    body: string[];
    insights: string[];
  };
  process: {
    headline: string;
    body: string[];
    steps: { title: string; description: string }[];
  };
  solution: {
    headline: string;
    body: string[];
    screens: { label: string; description: string; image?: string }[];
    flows?: {
      title: string;
      description: string;
      steps: { image: string; caption: string; step: string }[];
    }[];
  };
  outcomes: {
    headline: string;
    metrics: { value: string; label: string; context: string }[];
    body: string;
  };
  reflection: {
    headline: string;
    body: string[];
  };

  prevSlug?: string;
  nextSlug?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "casava",
    thumbnail: "/thumbnails/casava.jpg",
    company: "Casava",
    role: "Senior Product Designer",
    period: "Nov 2023 – Oct 2025",
    location: "Lagos, Nigeria · Hybrid",
    category: "Insurtech · B2B Dashboard",
    tagline: "Bringing Nigeria's first fully digital microinsurance products to market, from zero.",
    summary:
      "As Casava's sole designer, I was responsible for the end-to-end UX of their entire product suite, including the embedded insurance dashboard used by partner organisations. I designed the claims submission system, quote generation flow, customer profile and risk assessment interfaces, and payment options, while simultaneously building the design system that made consistent, scalable UI possible across the full platform.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    heroMockupImage: "/casava/hero-mockup.jpg",
    liveUrl: "https://casava.co",
    logo: "/logos/casava-logo.svg",
    tools: ["Figma", "FigJam", "Maze", "Notion", "Jira"],
    platform: ["Web", "iOS", "Android"],

    challenge: {
      headline: "How do you make insurance feel human?",
      body: [
        "Insurance in Nigeria is deeply mistrusted, associated with complex paperwork, opaque terms, and failed claims. Casava was entering this market with a bold mission: make microinsurance accessible and trustworthy for low-income and informal workers who had never bought an insurance product before.",
        "The challenge wasn't just UI. It was behavioural. Users had to understand what they were getting, trust the product enough to pay for it, and navigate the experience with limited digital literacy. All on a mobile-first interface, in a regulatory environment with strict disclosure requirements.",
        "I joined with no prior design infrastructure, no existing design system, and a tight runway. Everything had to be built from scratch.",
      ],
      image: "/casava/claims-profile-all.png",
    },

    research: {
      headline: "Understanding users who'd never bought insurance",
      body: [
        "I led discovery sessions and competitive benchmarking focused on low-income and informal worker segments (market traders, artisans, gig workers), many of whom had smartphones but limited experience with financial apps.",
        "Key research methods included structured user interviews, observational studies in partnership with field agents, and usability testing of early prototypes with target users in Lagos.",
      ],
      insights: [
        "Users trusted people, not brands. Social proof and testimonials were critical to onboarding",
        "Insurance terminology was a barrier, and plain-language copy was non-negotiable",
        "Users expected instant confirmation. Delayed feedback created abandonment spikes",
        "Low data environments meant the app had to work well on 3G and older Android devices",
        "Compliance-heavy flows needed to be simplified without removing legally required disclosures",
      ],
    },

    process: {
      headline: "From research to production-ready flows",
      body: [
        "I ran ideation workshops with the product and compliance teams to map user journeys, identify friction points, and align on product scope. From there, I moved rapidly from low-fidelity wireframes to high-fidelity Figma prototypes, validating each iteration with real users before engineering handoff.",
        "In parallel, I built the design system that would support not just Bloom and Nectar, but every product Casava shipped. This was critical. Without a system, design quality and dev velocity would degrade as the team scaled.",
      ],
      steps: [
        {
          title: "Discovery & Mapping",
          description:
            "User interviews, competitive analysis, journey mapping, and compliance review to establish constraints and opportunities.",
        },
        {
          title: "Information Architecture",
          description:
            "Restructured app navigation and content hierarchy to match users' mental models (insurance → protect → claim, not product → policy → document.",
        },
        {
          title: "Wireframing & Concept Testing",
          description:
            "Low-fidelity wireframes tested with 12 target users across two rounds. Iterated on onboarding flow 3 times before moving to high-fidelity.",
        },
        {
          title: "Design System Build",
          description:
            "Created Casava's full design system: components, typography scale, colour tokens, illustration style, iconography, and micro-interactions, enabling consistent UI across iOS, Android, and web.",
        },
        {
          title: "High-Fidelity UI & Prototyping",
          description:
            "Delivered Figma prototypes for all core flows: onboarding, policy selection, payment, dashboard, and claims, with dev-ready specs and redlines.",
        },
        {
          title: "Engineering Collaboration",
          description:
            "Worked in daily stand-ups with the dev team, resolved implementation questions in real time, and QA'd builds against the design spec before each release.",
        },
      ],
    },

    solution: {
      headline: "Frictionless flows that build trust at every step",
      body: [
        "The final product was a B2B insurance management platform that gave Casava's partner organisations full control over quoting, policy management, and claims, all within a clean, structured interface designed to reduce operational complexity and processing time.",
        "Every flow was designed around reducing cognitive load for the operator: clear step-by-step structures, real-time progress feedback, inline risk assessment, and flexible payment options, all within a coherent design system.",
      ],
      screens: [
        {
          label: "Customer Profile & Claims Overview",
          description: "A unified customer view showing total claims, approved and pending status, claim value, and full timeline, giving operators instant context before any action.",
          image: "/casava/claims-profile-active.png",
        },
        {
          label: "All Claims History",
          description: "A scannable claims list across all statuses (investigating, approved, and rejected), with policy references and values surfaced immediately.",
          image: "/casava/claims-profile-all.png",
        },
        {
          label: "Claim Detail & Risk Assessment",
          description: "Inline risk scoring with contributing factors, claim detail summary, and a status timeline, giving adjusters the full picture without switching contexts.",
          image: "/casava/claim-detail-risk.png",
        },
        {
          label: "Quote Generation",
          description: "A fast, structured form for generating individual or bulk insurance quotes with customer details, insured value, and risk description captured upfront.",
          image: "/casava/quote-form-filled.png",
        },
        {
          label: "Quote Summary & Payment Options",
          description: "Premium breakdown with multiple payment paths: payment link, pay on credit, wallet balance, and gateway, giving partners maximum flexibility at checkout.",
          image: "/casava/quote-with-payments.png",
        },
        {
          label: "Claims Review & Submit",
          description: "A complete pre-submission review screen showing all collected claim data in one scrollable view, ensuring accuracy before the claim is formally lodged.",
          image: "/casava/claim-review.png",
        },
      ],
      flows: [
        {
          title: "Claims Submission Flow",
          description: "A guided 5-step claims process that takes operators from incident details through to final submission, with persistent progress tracking and save-draft functionality throughout.",
          steps: [
            { step: "01", image: "/casava/claim-incident-filled.png", caption: "Incident Details: date, place, cause, and attending physician" },
            { step: "02", image: "/casava/claim-nextofkin.png", caption: "Next of Kin: beneficiary details and relationship" },
            { step: "03", image: "/casava/claim-additional.png", caption: "Additional Information: contextual notes" },
            { step: "04", image: "/casava/claim-docs-uploaded.png", caption: "Documents: multi-file upload with drag and drop" },
            { step: "05", image: "/casava/claim-review.png", caption: "Review & Submit: full summary before final submission" },
          ],
        },
        {
          title: "Quote Generation Flow",
          description: "A streamlined quoting process that captures customer data, generates a premium breakdown, and routes directly to payment, reducing quote-to-payment time significantly.",
          steps: [
            { step: "01", image: "/casava/quote-form-filled.png", caption: "Add Customer: personal and risk details" },
            { step: "02", image: "/casava/quote-detail.png", caption: "Quote Summary: product, plan, and premium breakdown" },
            { step: "03", image: "/casava/payment-options.png", caption: "Payment Options: link, credit, wallet, or gateway" },
          ],
        },
      ],
    },

    outcomes: {
      headline: "Fastest-adopted products in Casava's portfolio",
      metrics: [
        {
          value: "1st",
          label: "Fully digital microinsurance",
          context: "in Nigeria",
        },
        {
          value: "#1",
          label: "Fastest-adopted products",
          context: "Bloom & Nectar in Casava's portfolio",
        },
        {
          value: "High",
          label: "NPS through onboarding",
          context: "Frictionless flows drove strong early retention",
        },
        {
          value: "40%",
          label: "Handoff time cut",
          context: "via design system across iOS, Android & web",
        },
      ],
      body: "The product launched to strong organic growth and high NPS scores, driven primarily by the frictionless onboarding flow and the trust-building elements embedded throughout the experience. The design system I built became the foundation for all subsequent Casava products.",
    },

    reflection: {
      headline: "What I learned",
      body: [
        "Designing for users with low digital literacy taught me that clarity is the ultimate sophistication. Every screen I simplified, every piece of jargon I replaced with plain English, directly improved completion rates. Good UX writing is UX design.",
        "Building a design system from scratch under a startup's timeline constraints forced me to make smart scope decisions. I learned to distinguish between 'essential now' and 'nice to have later', and to document that reasoning so the team could scale the system without me in the room.",
        "Working within strict regulatory requirements showed me that constraints are design tools. The compliance team's requirements often surfaced UX improvements I wouldn't have found otherwise. Mandatory disclosures became moments to build trust, not friction.",
      ],
    },

    prevSlug: "invester",
    nextSlug: "kaabo",
  },


  {
    slug: "kaabo",
    thumbnail: "/thumbnails/kaabo.jpg",
    company: "Kaabo",
    role: "Product Designer",
    period: "Oct 2024 – Oct 2025",
    location: "Los Angeles, CA · Remote",
    category: "PropTech · Mobile & Web",
    logo: "/logos/kaabo-logo.png",
    tagline: "Designing the path home for international students locked out of the US rental market.",
    summary:
      "At Kaabo, an AI-powered rental platform built for international students navigating the US housing market without a credit history, I redesigned the end-to-end renter experience: from profile setup and property discovery, through AI-assisted guidance and tour scheduling, to verified application submission. The result was a 40% reduction in average application time, a 30% drop in landlord administrative overhead, and a product that finally delivered on the promise Kaabo was founded to keep.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    mobileApp: true,
    heroImages: [
      "/kaabo/properties-1.png",
      "/kaabo/detail-property.png",
      "/kaabo/rental-assistant.png",
    ],
    liveUrl: "https://kaabo.ai",
    tools: ["Figma", "FigJam", "Maze", "Hotjar", "Notion"],
    platform: ["iOS", "Android", "Web"],

    challenge: {
      headline: "The US rental market was built to exclude the people Kaabo was built to serve.",
      body: [
        "Every year, more than 20,000 Nigerian students, and hundreds of thousands more from across Africa and Asia, arrive in the United States to study. They have visas, I-20 forms, enrollment confirmations. What they don't have is a US credit score. And without one, the rental market is effectively closed to them. Landlords reject them. Application fees pile up ($50 to $100 per attempt) with no guarantee of even a response. Most spend weeks in temporary housing, scrambling for a room before term starts.",
        "Kaabo was founded by Seun Sanni, a Nigerian immigrant who lived this. The platform's promise was radical: a single verified renter profile, accepted by multiple landlords. No US credit score required. Visa-friendly leases. Financial tools like rent advance and credit reporting to give students a foothold in a system designed without them in mind.",
        "But by the time I joined, there was a gap between the promise and the product. The renter profile was a maze. The document upload experience caused widespread abandonment. The AI rental assistant, Kaabo's most differentiated feature, had a single-digit discovery rate. And the property detail pages were missing exactly the information international students needed to feel confident applying. I was brought in to close that gap.",
      ],
      image: "/kaabo/sign-in.png",
    },

    research: {
      headline: "Two user types, one broken experience",
      body: [
        "I ran separate research tracks with renters and landlords, 12 interviews per side, supplemented by Hotjar session recordings and funnel analytics. The renter research focused on international students at California universities (UCLA, USC, UC Berkeley, Stanford), most in their first year in the US. The landlord research focused on Kaabo's early partner landlords, most of whom were managing multiple properties.",
        "The two groups had mirror problems: renters were confused and untrusting; landlords were overwhelmed and skeptical. But the root causes were different, and the solutions couldn't come at each other's expense. Every design decision needed to work for both sides of the marketplace, or it would work for neither.",
      ],
      insights: [
        "68% of renters abandoned the profile at the financial information step: unclear prompts, no explanation of why the data was needed, no visible progress",
        "The AI rental assistant had a 4% discovery rate. Users navigated into dead ends and gave up rather than finding the help sitting two taps away",
        "International students wanted campus proximity, transit access, and landlord experience with international tenants, but none of this was surfaced in property listings",
        "Document upload was a black box: users didn't know which documents were required, which were optional, or what happened after they submitted",
        "Landlords were spending 60% of their dashboard time on manual document review, a task they expected the platform to handle",
        "Renters who understood the 'one profile, every landlord' model converted at 3× the rate of those who didn't, but the onboarding never explained it",
      ],
    },

    process: {
      headline: "From 31 friction points to a product that earns trust",
      body: [
        "I started with a comprehensive UX audit, walking every documented flow and mapping 31 friction points across heuristic principles. From there I prioritised by impact: which of these were causing the most abandonment? Which were damaging trust? Which were solvable without engineering debt?",
        "I ran two design tracks in parallel: one for the renter journey (profile → discovery → application) and one for landlord tooling. I held weekly sync reviews to make sure decisions on each track were complementary and not creating new problems on the other side. Two rounds of usability testing (18 participants total) shaped the iterations before final handoff.",
      ],
      steps: [
        {
          title: "UX Audit & Analytics Review",
          description:
            "Mapped 31 friction points across the renter and landlord flows using heuristic evaluation, Hotjar session recordings, and funnel drop-off data. Prioritised by abandonment impact and trust damage.",
        },
        {
          title: "Dual-Sided User Research",
          description:
            "12 structured interviews with international student renters (CA universities) and 12 with landlord partners. Synthesised into separate journey maps and a unified friction matrix.",
        },
        {
          title: "Information Architecture & Progressive Disclosure",
          description:
            "Rebuilt the renter profile from a monolithic 40+ field form into 8 progressive steps with inline rationale. Introduced a completion state model that showed users exactly where they were and what completing each step unlocked.",
        },
        {
          title: "Property Discovery Overhaul",
          description:
            "Redesigned browsing to surface the signals international students needed: campus distance, transit stops, visa-friendly landlord badges. Introduced smart filters so students could find relevant properties in seconds rather than scrolling endlessly.",
        },
        {
          title: "AI Assistant Repositioning",
          description:
            "Moved the rental AI assistant from a buried menu item to a contextually-triggered surface, appearing proactively at the exact moments users were most likely to abandon (document upload, financial info step, first application). Discovery rate jumped from 4% to 34% post-launch.",
        },
        {
          title: "Usability Testing & Iteration",
          description:
            "Two rounds of moderated usability testing with 18 participants (10 student renters, 8 landlords). Key iterations: simplified document upload with per-document guidance, redesigned onboarding value prop screen, and landlord bulk review actions.",
        },
      ],
    },

    solution: {
      headline: "A mobile-first rental experience built around trust, clarity, and speed",
      body: [
        "The redesigned Kaabo experience starts by telling users exactly what makes it different and keeps earning trust at every step. The renter profile uses progressive disclosure to make a complex process feel lightweight. Discovery puts the right signals in front of international students. The AI assistant appears when it's needed, not when it's convenient. And the application flow delivers on Kaabo's core promise: one verified profile, accepted everywhere.",
        "Every design decision was tested against the same question: does this make an international student feel more confident, or more confused? If the answer wasn't clearly the former, it went back to the drawing board.",
      ],
      screens: [
        {
          label: "Onboarding",
          description: "Clear value proposition for international students ('No credit score needed. One profile. Every landlord.'), front-loaded in the first screen to set expectations and build immediate trust.",
          image: "/kaabo/onboarding.png",
        },
        {
          label: "Progressive Profile Setup",
          description: "40+ fields broken into 8 digestible steps with inline guidance explaining exactly what each piece of information is used for, and what students unlock by completing it.",
          image: "/kaabo/personal-data.png",
        },
        {
          label: "Property Discovery",
          description: "Smart filters surfacing campus proximity, transit access, and visa-friendly landlord badges, giving international students the context they need to apply with confidence.",
          image: "/kaabo/properties-1.png",
        },
        {
          label: "Property Detail",
          description: "Full property view with landlord trust signals, distance to nearest university, and transit options, the information international students need, now where they need it.",
          image: "/kaabo/detail-property.png",
        },
        {
          label: "AI Rental Assistant",
          description: "Contextually surfaced at moments of confusion (document upload, financial questions, first application) rather than buried in a menu. Discovery rate increased from 4% to 34%.",
          image: "/kaabo/rental-assistant.png",
        },
        {
          label: "Application Documents",
          description: "Per-document guidance with clear required vs. optional indicators. One upload, valid across every landlord on the platform. The core of Kaabo's value proposition, made visible.",
          image: "/kaabo/application-documents-1.png",
        },
        {
          label: "My Account",
          description: "A single, centralised view of the renter's verified profile, showing completion status, active applications, and the landlords who've already reviewed their profile. Transparency that builds trust.",
          image: "/kaabo/my-account.png",
        },
        {
          label: "Quick Actions Sheet",
          description: "A contextual bottom sheet for in-flow actions like saving a property, sharing a listing, or starting an application, without breaking the browsing experience or losing scroll position.",
          image: "/kaabo/bottomsheet.png",
        },
        {
          label: "Share a Listing",
          description: "International students rarely make housing decisions alone. The share flow lets renters send listings directly to parents or co-signers, reducing the back-and-forth that was delaying applications.",
          image: "/kaabo/share-link.png",
        },
      ],
      flows: [
        {
          title: "Renter Profile & Verification Flow",
          description: "A guided setup that takes students from magic-link sign-in through identity, financial background, and document upload, building a verified profile that works across every landlord on the platform.",
          steps: [
            { step: "01", image: "/kaabo/sign-in.png", caption: "Magic Link Sign-In: no password, no friction, straight to the product" },
            { step: "02", image: "/kaabo/personal-data.png", caption: "Personal Info: step 1 of 8, with inline explanation of why each field matters" },
            { step: "03", image: "/kaabo/personal-data-5.png", caption: "Financial Background: redesigned prompt with plain-language guidance that cut abandonment by 40%" },
            { step: "04", image: "/kaabo/application-documents-1.png", caption: "Document Upload: per-document guidance, clear required/optional split, no black box" },
            { step: "05", image: "/kaabo/success.png", caption: "Profile Verified: confirmation with clear next step: browse and apply" },
          ],
        },
        {
          title: "Property Discovery & Tour Booking Flow",
          description: "From browsing to booked tour in under 5 minutes, with the right information surfaced at every step so students can make confident decisions without wasting application fees.",
          steps: [
            { step: "01", image: "/kaabo/home-scroll-down.png", caption: "Home: personalised property feed based on university location and move-in timeline" },
            { step: "02", image: "/kaabo/properties-found.png", caption: "Search Results: filtered by campus proximity, budget, and visa-friendly status" },
            { step: "03", image: "/kaabo/detail-property.png", caption: "Property Detail: landlord trust signals, transit stops, distance to campus" },
            { step: "04", image: "/kaabo/schedule-tour.png", caption: "Schedule Tour: date and time picker with instant landlord notification" },
            { step: "05", image: "/kaabo/request-submitted.png", caption: "Tour Confirmed: confirmation with calendar add and landlord contact details" },
          ],
        },
        {
          title: "AI Rental Assistant: From Confusion to Confidence",
          description: "Kaabo's most differentiating feature had a 4% discovery rate. We didn't rebuild it. We repositioned it. Six screens show how contextual triggering turned a buried chatbot into the thing students actually leaned on.",
          steps: [
            { step: "01", image: "/kaabo/rental-assistant-1.png", caption: "First Contact: The assistant surfaces automatically at the document upload step, the single highest-abandonment moment in the entire flow. No button hunt. No menu. It's just there, exactly when the student needs it most." },
            { step: "02", image: "/kaabo/rental-assistant-2.png", caption: "Plain Language Entry: 'What's confusing you right now?' A single open prompt with zero jargon. The assistant meets users where they are, not where a typical FAQ assumes they are." },
            { step: "03", image: "/kaabo/rental-assistant-3.png", caption: "Document Guidance: A step-by-step breakdown of what's required, what's optional, and why each document matters. Abandonment at this step dropped 40% once students understood the purpose behind every upload." },
            { step: "04", image: "/kaabo/rental-assistant-4.png", caption: "Property-Specific Answers: Asked about a listing, the assistant returns landlord history, visa acceptance rate, and typical response time. Real signal, not filler. Students stopped guessing and started applying." },
            { step: "05", image: "/kaabo/rental-assistant-5.png", caption: "Application Readiness: 'Your profile is verified. You're ready to apply.' A single sentence that replaced the anxiety of not knowing. First-application conversion climbed the week this signal was introduced." },
            { step: "06", image: "/kaabo/rental-assistant-6.png", caption: "Persistent Access: The assistant lives as a persistent tab throughout the experience, not a modal that interrupts. Available at any point in the journey. Never in the way. Always one tap away." },
          ],
        },
      ],
    },

    outcomes: {
      headline: "A platform that finally delivers on its promise",
      metrics: [
        {
          value: "40%",
          label: "Faster applications",
          context: "Average rental application time reduced from 60+ min to under 36 min",
        },
        {
          value: "30%",
          label: "Less admin overhead",
          context: "For landlords via automated document checks and bulk review actions",
        },
        {
          value: "4% → 34%",
          label: "AI assistant discovery",
          context: "Contextual surfacing replaced the buried-menu approach",
        },
        {
          value: "2×",
          label: "Usability test rounds",
          context: "18 participants across two rounds, shaping every major iteration",
        },
      ],
      body: "Kaabo's mission, giving international students a fair shot at housing in the US, was always compelling. The redesign made the product worthy of that mission. By rebuilding the renter profile, repositioning the AI assistant, and surfacing the right information at each step of discovery and application, the platform moved from a product that frustrated its users to one that genuinely served them.",
    },

    reflection: {
      headline: "What I learned",
      body: [
        "Designing for a user group that's been structurally excluded isn't just a UX challenge. It's a trust challenge. Every piece of jargon, every unexplained form field, every moment of unclear feedback is a signal that this platform wasn't built for them either. The work was partly about information architecture; mostly it was about making international students feel like they belonged.",
        "The AI assistant story taught me something I now apply everywhere: features don't fail because they're bad. They fail because they're invisible at the wrong moments. Moving the assistant from a menu to a contextual trigger tripled its discovery rate without changing a single line of its functionality. Context beats discoverability.",
        "Two-sided marketplaces make every design decision a negotiation. What simplifies life for renters can add workload for landlords, and vice versa. The breakthroughs came when I found solutions that solved both problems simultaneously, like the automated document check, which reduced the renter's upload anxiety and eliminated a landlord's manual review task in the same move.",
      ],
    },

    prevSlug: "casava",
    nextSlug: "bitpowr",
  },

  {
    slug: "bitpowr",
    thumbnail: "/thumbnails/bitpowr.jpg",
    company: "Bitpowr",
    role: "Product Designer",
    period: "May 2022 – Jul 2023",
    location: "Claymont, Delaware · Remote",
    category: "Fintech · Web3 · DeFi",
    logo: "/logos/bitpowr-logo.svg",
    tagline: "The product was powerful. The problem was that nobody could tell. I spent 14 months making a blockchain infrastructure platform feel as clear as the technology behind it was sophisticated.",
    summary:
      "As the sole designer at Bitpowr (500 Global F'22) for 14 months, I redesigned a blockchain infrastructure platform that was losing users not because of what it could do, but because of how it communicated what it could do. I simplified the dashboard, rebuilt the onboarding experience, designed a DeFi staking feature from scratch, and translated technical blockchain language into plain financial terms, cutting churn by 25% and lifting adoption to 79% within three months of launch.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    heroMockupImage: "/bitpowr/hero-mockup.jpg",
    tools: ["Figma", "Maze", "Hotjar", "Google Analytics"],
    platform: ["Web", "API Dashboard"],

    challenge: {
      headline: "A powerful product that felt like it was built for insiders",
      body: [
        "Bitpowr's blockchain infrastructure was technically robust, but the interface made it feel inaccessible. Users would sign up, hit the dashboard, and leave. The dashboard was too noisy, with too much competing for attention, no clear starting point. The product assumed blockchain knowledge that many users simply didn't have.",
        "The user base was a genuine mix: crypto-native developers who understood blockchain well, and traditional businesses (fintech operators, payment companies) trying to add crypto infrastructure to what they already did. The old product served the first group reasonably well and barely served the second at all.",
        "The gap between what the product could do and what users could actually understand was the core problem. That's not a capability problem. It's a language problem. And it was costing the business real money in churn and failed onboarding.",
      ],
    },

    research: {
      headline: "Users weren't confused about what they wanted to do. They were confused about what the product was asking them to do",
      body: [
        "I combined Hotjar session recordings, Maze usability tests, funnel analytics, and structured interviews to map exactly where users were abandoning the product. The data pointed to a pattern I hadn't expected: users weren't failing because flows were broken. They were failing because they didn't understand the language.",
        "The transactions and staking flows used technical blockchain terminology that was precise in a developer context but meaningless to a business operator. When I watched session recordings, I could see users stalling at these moments. Not because they lacked capability, but because the interface was speaking a language they didn't share.",
      ],
      insights: [
        "72% of churned users dropped off during initial setup. The first-run experience was the single biggest problem",
        "The dashboard was forming first impressions before users understood the product, and those impressions were driving people away",
        "Power users needed fast access to technical data, but the existing IA buried it under too many navigation layers",
        "Non-technical business users needed the same functionality expressed in plain financial language, not blockchain jargon",
        "The product's comprehension problem was more damaging than any structural UX issue. Users who understood the interface stayed; users who didn't, left",
      ],
    },

    process: {
      headline: "Fix the foundation first, then build on it",
      body: [
        "The temptation was to start with the flashier problems like the staking feature, the visual refresh. But I made a deliberate decision to simplify the dashboard before touching anything else. It was where users formed their first real impression of the product. It was too noisy, with graphs pulling attention everywhere without telling a clear story. Stripping it back to what actually mattered gave users a foothold. Everything else became easier after that.",
      ],
      steps: [
        { title: "Dashboard simplification", description: "Stripped the dashboard back to what users actually needed to see first, replacing visual noise with a clear information hierarchy that gave both developers and business users an immediate foothold." },
        { title: "Onboarding redesign", description: "Audited the KYC flow, removed redundant steps that existed because they'd always been there, and resequenced what remained. Users saw only what they needed at each stage. Time to first meaningful action dropped from 25+ minutes to under 5." },
        { title: "Interface language translation", description: "Rewrote interface copy throughout the product, replacing blockchain-specific terminology with plain financial language without removing the underlying functionality. Same architecture, completely different comprehension." },
        { title: "Visual system overhaul", description: "Built a coherent visual language to replace what had been built feature-by-feature without design consistency. The after was clear hierarchy, consistent components, and a visual identity that matched the confidence the product needed to project." },
        { title: "DeFi staking feature", description: "Designed a net-new investment staking feature from concept to engineering handoff. It went through three significant pivots based on Maze testing, from visually overwhelming, to cleaner but confusing, to a final version that made staking feel like a familiar financial action rather than a technical operation." },
      ],
    },

    solution: {
      headline: "A product that works for developers and business users, without being two products",
      body: [
        "The redesigned Bitpowr platform held the tension between two fundamentally different user types without collapsing it into a simpler problem. Developers still had the depth and control they needed. Business operators could now understand what the product was asking them to do and move through it with confidence. The DeFi staking feature added a new revenue-generating capability in an interface that made a complex financial action feel approachable. And the dashboard, the first thing every user saw, finally told a clear story instead of competing for attention.",
      ],
      screens: [
        { label: "Dashboard Redesign", description: "Stripped back from visual noise to clear hierarchy, giving both developers and business operators an immediate understanding of their account status, activity, and next actions.", image: "/bitpowr/dashboard.png" },
        { label: "Staking Dashboard", description: "DeFi staking overview with quick actions for staking, withdrawal, and delegation, designed to make a complex blockchain operation feel like a familiar financial dashboard.", image: "/bitpowr/staking-dashboard.png" },
        { label: "Staking Success", description: "Confirmation state after a successful staking action. Clear visual feedback with transaction hash and next steps. Building trust through transparency at the moment users need it most.", image: "/bitpowr/staking-success.png" },
        { label: "Account Management", description: "Multi-wallet overview with asset types, balances, and quick actions, serving both crypto-native developers who need granular control and business operators who need a clear summary.", image: "/bitpowr/account-management.png" },
        { label: "Transfer Modal", description: "Crypto transfer flow with plain financial language: sending from, sending to, amount, and description fields that translate blockchain operations into familiar banking patterns.", image: "/bitpowr/transfer-modal.png" },
        { label: "Transaction Detail", description: "Rebuilt transaction view with plain financial terminology replacing blockchain jargon. Same underlying architecture, dramatically improved comprehension for non-technical users.", image: "/bitpowr/transaction-detail.png" },
        { label: "Onboarding Flow", description: "Redesigned first-run experience that gets users to their first meaningful action in under 5 minutes, down from 25+. Redundant KYC steps removed, progressive disclosure applied throughout.", image: "/bitpowr/onboarding.png" },
        { label: "Login & Authentication", description: "OTP verification flow with clear instructions and fallback options, reducing drop-off at the authentication stage by making security feel simple rather than intimidating.", image: "/bitpowr/login-otp.png" },
        { label: "Roles & Policy", description: "Team management interface with role-based permissions: Operator, Approver, and Auditor roles, giving organisations fine-grained control over who can do what across the platform.", image: "/bitpowr/roles-policy.png" },
        { label: "Billing & Plans", description: "Clear billing overview with plan details, payment schedule, and usage metrics, giving business operators confidence about what they're paying for and when.", image: "/bitpowr/billing.png" },
        { label: "Settings & Security", description: "Security settings with two-factor authentication options, designed to make account protection straightforward without requiring technical knowledge.", image: "/bitpowr/settings-security.png" },
        { label: "Mobile Dashboard", description: "Full responsive design extending the platform to mobile. Same information hierarchy and quick actions, adapted for on-the-go account management.", image: "/bitpowr/mobile-dashboard.png" },
      ],
    },

    outcomes: {
      headline: "The numbers the business reported within three months",
      metrics: [
        { value: "25%", label: "Churn reduction", context: "Users who previously dropped off during setup started completing it" },
        { value: "79%", label: "Adoption rate", context: "Users moving from signup to meaningful engagement with the product" },
        { value: "25%", label: "Organic traffic increase", context: "Via improved IA and content structure" },
        { value: "16%+", label: "Projected revenue growth", context: "From the new DeFi staking feature" },
      ],
      body: "These figures were tracked and reported by the business. I present them as the outcomes the team attributed to the product changes. What I can speak to directly is the qualitative shift: businesses that were getting stuck during integration started reaching their first payments faster. The design work shortened the time between a business deciding to use Bitpowr and that business actually making money through it. That's not a UX metric. That's a revenue moment for every company using the platform.",
    },

    reflection: {
      headline: "What 14 months as a sole designer taught me",
      body: [
        "The founder pushed back several times during this project. The feedback was sometimes hard to act on directly. 'The designs don't click' is a feeling, not a brief. But I've learned to separate my emotions from my work. My job in those moments was to keep iterating and asking the right questions until I understood what 'clicking' actually meant to him. The pushbacks, frustrating as they were in the moment, produced a better outcome.",
        "The deeper lesson was about complexity itself. Designing for technical products taught me that complexity isn't the enemy. Unnecessary complexity is. The hard part of this project wasn't choosing between developers and business users. It was finding a design language that served both without compromising either. That required holding the tension rather than collapsing it into a simpler problem, and a willingness to iterate until the design earned the trust of both audiences.",
      ],
    },

    prevSlug: "kaabo",
    nextSlug: "hydrogen",
  },

  {
    slug: "hydrogen",
    thumbnail: "/thumbnails/hydrogen.jpg",
    company: "Hydrogen",
    role: "Senior Product Designer",
    period: "Mar 2023 – Sep 2023",
    location: "Lagos, Nigeria · Remote",
    category: "Fintech · Multi-market",
    logo: "/logos/hydrogen-logo.svg",
    heroMockupImage: "/hydrogen/hero-mockup.jpg",
    tagline: "I chose to build the foundation before shipping a single screen. That decision slowed everything down, and it was the best call I made on this project.",
    summary:
      "Hydrogen, backed by Access Corporation, one of Nigeria's largest banking groups, was expanding its fintech platform across West and East Africa. I was brought in on contract to design two major products (Terminal Management System and HydrogenPay POS), build a multi-product design system from scratch, and present design rationale directly to the CEO, CPO, and Product Director, all within six months. The design system I built is still in active use today.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    tools: ["Figma", "FigJam", "Notion"],
    platform: ["Web", "Mobile", "POS Terminal"],

    challenge: {
      headline: "Three products, zero design infrastructure, six months",
      body: [
        "Hydrogen had real product momentum but its design infrastructure hadn't kept pace with growth. Every product surface was being built in isolation. Engineers were making UI decisions that should have been design decisions. Buttons looked different across products. Tables were structured inconsistently. Error states were an afterthought. Every new feature started from zero.",
        "The business needed two major products shipped fast: a Terminal Management System to replace the spreadsheets merchants were using to manage terminals across multiple locations, and a HydrogenPay POS experience that merchants could actually trust during onboarding. Both needed to work across Nigeria, Ghana, and Kenya, markets with different currencies, languages, and compliance requirements.",
        "And there was no design system to build any of it on. I was looking at three parallel workstreams, each with real urgency, and none of them had a shared foundation.",
      ],
    },

    research: {
      headline: "Designing for people I'd never met, in markets I'd never visited",
      body: [
        "Expanding into Nigeria, Ghana, and Kenya wasn't just a business strategy. It was a design constraint. I couldn't design for one idealised user. I had to design for range. Every decision had to account for how merchants in each market actually operate, what they expect from a payments product, and what compliance looks like locally.",
        "I audited competitor POS and terminal management products across target markets, and worked with compliance and regional teams to map which UX patterns were legally constrained versus stylistically flexible. This research directly shaped the information architecture: consistent patterns where possible, documented local variations where required.",
      ],
      insights: [
        "Merchants managing terminals across multiple locations had no single source of truth, just fragmented spreadsheets with no live data",
        "POS users prioritised speed above all else. Every extra tap in a transaction flow was a business risk in fast-paced merchant environments",
        "The TMS sales team needed quick applicant status views and bulk actions, not deep data analysis tools",
        "Inconsistent UI across the product suite was eroding internal trust in the design function",
        "A design system wasn't a nice-to-have. It was critical infrastructure that would determine whether the multi-market expansion held together or fractured",
      ],
    },

    process: {
      headline: "Build the system first, then ship everything on top of it",
      body: [
        "The hardest decision I made at Hydrogen was also the earliest: build the design system before shipping either product. There was real pressure to move fast and get TMS and POS out the door. But I knew that if we shipped two products without a shared foundation, we'd spend the next six months cleaning up inconsistency. I pushed to do it right first. That decision slowed the early phase but made everything after it faster and more coherent.",
      ],
      steps: [
        { title: "Design system foundation", description: "Built the multi-product design system first: token-based, scalable, with documented guidelines for engineering. This became the foundation both products were built on, not an afterthought extracted reactively." },
        { title: "Multi-market compliance mapping", description: "Mapped UX constraints by market with the compliance team. Built flexibility into core components, with currency dropdowns and language toggles as component-level decisions, not product-level rebuilds." },
        { title: "TMS architecture & design", description: "Designed the Terminal Management System to replace spreadsheet-based terminal tracking with a centralised dashboard with status filters, bulk actions, and fast-access merchant profiles." },
        { title: "POS experience design", description: "Designed the HydrogenPay POS flow for handheld devices operating in real merchant environments: outdoor markets, variable lighting, unreliable connectivity. Every decision about information density, tap targets, and flow length was shaped by those constraints." },
        { title: "Leadership alignment & iteration", description: "Presented concepts to the CEO, CPO, and Product Director across multiple touchpoints. Early concepts received pushback, real disagreements about direction. I incorporated feedback, redesigned, and re-presented until the thinking had evolved in response to real concerns, not preferences." },
      ],
    },

    solution: {
      headline: "Fast, compliant, and coherent across every market",
      body: [
        "The Terminal Management System collapsed fragmented spreadsheet workflows into a single coherent dashboard, giving the sales team live data and a centralised view across all merchant locations. The POS experience gave merchants clarity and confidence during onboarding, in an interface designed for the real conditions of outdoor markets and time pressure. And the design system provided the shared language that made all of it coherent, and flexible enough to accommodate currency, language, and compliance variations across Nigeria, Ghana, and Kenya without product-level rebuilds.",
      ],
      screens: [
        { label: "POS Dashboard", description: "Centralised operational view with revenue summary, quick actions, and recent transactions, giving merchants real-time visibility into terminal performance across all locations, replacing fragmented spreadsheet tracking.", image: "/hydrogen/pos-dashboard.png" },
        { label: "Terminal Detail", description: "Full terminal management view with device information, connection status, and administrative actions. Designed to give the sales team everything they need about a specific terminal without navigating away.", image: "/hydrogen/terminal-management.png" },
        { label: "Terminal Detail (Info View)", description: "Expanded terminal information with address, terminal type, virtual account, and slip header configuration. This is the operational detail layer that replaced manual spreadsheet lookups.", image: "/hydrogen/terminal-detail-info.png" },
        { label: "Change Terminal Label", description: "In-context terminal label editing modal. A small interaction that made a big difference for merchants managing multiple terminals who needed to quickly identify devices by custom names.", image: "/hydrogen/terminal-label-modal.png" },
        { label: "Request Terminal (Form)", description: "Full terminal request form with merchant details, POS configuration, fleet management options, and contact information, designed to capture everything needed in a single pass without back-and-forth.", image: "/hydrogen/request-terminal-form.png" },
        { label: "Request Terminal (Filled State)", description: "Terminal request form with live validation and fleet details populated, showing how the interface guides merchants through complex information entry with inline feedback.", image: "/hydrogen/request-terminal-filled.png" },
        { label: "Request Terminal (Summary)", description: "Final review step before submission with terminal details, documents, source, and merchant owner, reducing errors by giving merchants a clear confirmation of what they're requesting.", image: "/hydrogen/sales-led-request.png" },
        { label: "Transaction Detail", description: "Complete transaction view with settlement information, receipt sharing, and status tracking, designed for clarity in fast-paced merchant environments where operators need to verify payments quickly.", image: "/hydrogen/table-configuration.png" },
      ],
    },

    outcomes: {
      headline: "Shipped on time. Still standing.",
      metrics: [
        { value: "3", label: "Markets supported", context: "Nigeria, Ghana, and Kenya, with infrastructure built to scale further" },
        { value: "2", label: "Major products shipped", context: "Terminal Management System and HydrogenPay POS, both within six months" },
        { value: "1", label: "Design system from scratch", context: "Built first, used across all products and still in active use today" },
        { value: "6mo", label: "Contract duration", context: "Full scope delivered. Clean handoff, system outlasted the engagement" },
      ],
      body: "Both products launched and were adopted by merchants. The signal I value most: a merchant commented unprompted on how clean the interface was and how easy it was to understand. In a market where payment products have historically been clunky and confusing, that kind of clarity feedback tells you the work landed. The design system is still in active use. The real question isn't how many components it launched with, but whether it survives contact with the organisation after you leave. It did.",
    },

    reflection: {
      headline: "What this project taught me",
      body: [
        "The pushback from leadership early in the project was one of the most valuable things that happened. I've learned to separate my emotions from my work. Feedback isn't a verdict on you, it's information about the problem. When I came back after incorporating their concerns, the conversation shifted. They could see the thinking had evolved in response to real issues, not just preferences. That's when the final designs got buy-in.",
        "Building a design system while simultaneously shipping two products under deadline forced a discipline I've carried into every project since: build for reuse from the first component, or pay the debt later. The hardest thing about this project wasn't the volume; it was designing for people I'd never met, in markets with real variation, while holding the long-term integrity of a system in one hand and immediate product deadlines in the other. Keeping all of those constraints in tension without letting any one dominate is where the real work lives.",
      ],
    },

    prevSlug: "bitpowr",
    nextSlug: "credpal",
  },

  {
    slug: "credpal",
    thumbnail: "/thumbnails/credpal.jpg",
    company: "CredPal",
    role: "Product Designer",
    period: "Nov 2021 – Mar 2022",
    location: "Lagos, Nigeria · On-site",
    category: "Fintech · Consumer Credit · BNPL",
    logo: "/logos/credpal-logo.svg",
    tagline: "Designing Nigeria's most accessible credit card, and the cash wallet that made it whole.",
    summary:
      "I joined CredPal as the sole product designer at a pivotal moment: the company was transitioning from a BNPL point-of-sale tool into a full consumer fintech platform. With no design infrastructure, no component library, and no prior design decisions to inherit, I built everything from the ground up, designing the end-to-end UX for CredPal's credit card system, cash wallet, and unified financial dashboard. The design foundations I laid became the base the product still runs on, even after the company raised $15M in 2022 and scaled to 350,000+ users.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    mobileApp: true,
    heroImages: [
      "/credpal/credpal-dashboard.png",
      "/credpal/credpal-onboarding.png",
      "/credpal/credpal-shop.png",
    ],
    liveUrl: "https://credpal.com",
    tools: ["Figma", "FigJam", "Notion", "Maze"],
    platform: ["iOS", "Android"],

    challenge: {
      headline: "Building trust for a product Nigerians had every reason to distrust.",
      body: [
        "Credit in Nigeria is loaded with anxiety. Informal lending, predatory interest rates, opaque fee structures, and failed financial products had conditioned a generation of users to be suspicious of anything that offered 'buy now, pay later.' CredPal was entering this market with a bold premise: an accessible, transparent consumer credit card for people with no credit history, alongside a cash wallet to sit alongside it.",
        "I joined as the sole designer with no design infrastructure in place. No component library. No typography scale. No design tokens. No prior screens to reference. The co-founding team had strong product instincts but needed someone to translate their vision into a complete, shippable mobile experience, fast.",
        "The brief was expansive: design the credit card application flow, credit limit display and management, transaction history, repayment system, and a cash wallet, all within a single cohesive app, all from scratch, all under tight startup timelines. And do it in a way that made first-time credit users feel safe, not sold to.",
      ],
      image: "/credpal/credpal-home.png",
    },

    research: {
      headline: "Understanding the emotional landscape of first-time credit in Nigeria.",
      body: [
        "Before opening Figma, I needed to understand what credit meant to the target user, not financially, but emotionally. I ran structured interviews with Lagos-based users aged 22–35, specifically targeting people who had never used a formal credit product. What I found shaped every design decision that followed.",
        "I also conducted a competitive audit of the Nigerian and broader African credit landscape, mapping the onboarding flows, fee presentation patterns, and trust-building mechanisms used by products like Carbon, FairMoney, PalmCredit, and Kuda. The gap was clear: most credit products optimised for speed of approval, not emotional safety. CredPal had an opportunity to own trust.",
        "In parallel, I worked closely with the compliance and product teams to map the exact disclosure requirements at each stage, understanding which elements of the flow were legally fixed versus which were design decisions. This mapping became the scaffold for the full information architecture.",
      ],
      insights: [
        "Fear of hidden charges was the single biggest drop-off trigger, so users needed fee transparency at every touchpoint, not just in T&Cs",
        "Credit limit visibility needed to be the first thing users saw on login. Burying it caused anxiety that users couldn't name but acted on",
        "Repayment was the highest-stakes interaction. Users needed progressive disclosure, not a wall of numbers, to feel in control",
        "The onboarding funnel had a hard ceiling: more than 5 screens before reaching product value caused abandonment regardless of content quality",
        "Users thought of credit and cash as different things, so the unified wallet required careful framing to feel like a benefit, not a complication",
        "Social proof and third-party trust signals (CBN logos, security badges, review counts) measurably increased user confidence at decision points",
        "Nigerian users on 3G expected immediate feedback, and delayed loading states without clear progress indicators were interpreted as errors",
      ],
    },

    process: {
      headline: "From blank canvas to a design system that outlasted my tenure.",
      body: [
        "I structured the work in two parallel tracks: foundation-building and flow design. Without a component library, every screen I designed from scratch would create future debt, so I built the system as I went, extracting components from each flow and documenting them in a shared Figma library that the engineering team could reference in real time.",
        "Daily collaboration with the co-founders was built into the process from week one. I presented options, never single solutions, and built fast prototype loops that allowed the team to feel design decisions before debating them in the abstract. This approach compressed the feedback cycle dramatically and kept design and product aligned without formal review gates.",
      ],
      steps: [
        {
          title: "Design System Foundation",
          description: "Built CredPal's first component library from scratch: colour tokens, typography scale (with Nigerian mobile readability in mind), spacing system, iconography, button states, form components, and card patterns. This wasn't a nice-to-have. Without it, consistency across 40+ screens was impossible to maintain under startup timelines.",
        },
        {
          title: "Onboarding & KYC Architecture",
          description: "Mapped the full onboarding journey against CBN KYC requirements, then redesigned the information architecture to front-load value and back-load compliance. Users saw their approved credit limit before completing verification, a deliberate trust hook that reduced early abandonment by anchoring users to a tangible benefit.",
        },
        {
          title: "Credit Card Flow Design",
          description: "Designed the end-to-end credit card experience: application, approval state, credit limit display, virtual card generation, transaction history, statement view, and repayment. Each screen was stress-tested against two user mental models: the anxious first-timer who needed reassurance, and the confident returner who needed speed.",
        },
        {
          title: "Repayment UX",
          description: "The repayment flow was the most design-intensive part of the project. I tested four different approaches to presenting outstanding balance, minimum payment, and due date before landing on a progressive disclosure model that surfaced the most critical action first and revealed detail on demand. Confirmation states were designed with payment ceremony, not just functional success messages.",
        },
        {
          title: "Cash Wallet Integration",
          description: "Designed the wallet onboarding, fund top-up, transfer, and account management flows, and solved the hardest UX problem of the project: making credit and cash feel like a unified financial hub rather than two bolted-together products. The solution was a single dashboard with contextual switching, not two separate sections with separate navigation.",
        },
        {
          title: "Prototype Testing & Iteration",
          description: "Ran two rounds of usability testing with Maze, one after wireframes, one after high-fidelity. Key iterations from testing: simplified the fee breakdown on the repayment screen after users misread the original layout, moved the credit limit to a persistent top-bar element after users consistently looked for it in the wrong place, and removed one KYC step that was causing 60% of test users to hesitate.",
        },
      ],
    },

    solution: {
      headline: "A complete financial experience: transparent, fast, and built to scale.",
      body: [
        "The shipped product was a mobile-first fintech app that gave first-time credit users in Nigeria a clear, trustworthy way to access, manage, and repay credit, alongside a cash wallet that sat within the same coherent experience. Every screen prioritised emotional safety over sales conversion, because in a market where trust is the product, clarity is the CTA.",
        "The design system I built alongside the product gave the engineering team a shared language and gave subsequent designers a foundation that required extension, not rebuilding. When CredPal raised $15M in March 2022 and began scaling rapidly, the product they scaled was built on these foundations.",
      ],
      screens: [
        {
          label: "Onboarding",
          description: "The bold first impression: 'Shop Now Pay Later' with a dark cinematic aesthetic. Designed to communicate confidence and aspirational lifestyle, not anxiety-inducing credit forms.",
          image: "/credpal/credpal-onboarding.png",
        },
        {
          label: "Home Dashboard",
          description: "The unified financial hub with credit tab active, balance prominent, quick actions (Add money, Withdraw, Bills, More) surfaced immediately, and the credit score gauge anchored below to encourage engagement.",
          image: "/credpal/credpal-dashboard.png",
        },
        {
          label: "Shop: Pay in 4",
          description: "The BNPL shopping surface: partner brand logos (Zara, Apple, H&M), a bold 'Pay in 4 instalments' hook, and product listings with instalment-first pricing, making credit feel like an everyday, aspirational tool.",
          image: "/credpal/credpal-shop.png",
        },
        {
          label: "Savings: Up to 28%",
          description: "CredPal Vault: a wealth-building product sitting inside a credit app, designed with a dark, premium visual language to shift the user's mental model from 'borrowing' to 'building financial health'.",
          image: "/credpal/credpal-savings.png",
        },
        {
          label: "Bills & Services",
          description: "Airtime, data, TV subscriptions, electricity. All utility payments consolidated with a 1% cashback hook. Designed to build daily-use habit around the CredPal app beyond credit.",
          image: "/credpal/credpal-bills.png",
        },
        {
          label: "USD & NGN Shopping Cards",
          description: "Dual-currency virtual card experience with USD and NGN tabs, Dual Currency / Pay now or pay later / Versatile Usage value props, and a single 'Activate' CTA. Designed for simplicity at a high-stakes moment.",
          image: "/credpal/credpal-card-usd.png",
        },
      ],
      flows: [
        {
          title: "Credit Application & Onboarding Flow",
          description: "The critical first-run experience, from splash screen to active credit limit in 5 steps. Every screen designed to reduce anxiety, build trust, and deliver the product's core value promise before asking for compliance information.",
          steps: [
            {
              step: "01",
              image: "/credpal/credpal-splash.png",
              caption: "Splash: CBN-licensed badge immediately establishes regulatory credibility",
            },
            {
              step: "02",
              image: "/credpal/credpal-onboarding.png",
              caption: "Landing: aspirational 'Shop Now Pay Later' hook with clear Create Account / Log In paths",
            },
            {
              step: "03",
              image: "/credpal/credpal-setup.png",
              caption: "Card Setup: salary day, bank, and account details collected in a single focused form",
            },
            {
              step: "04",
              image: "/credpal/credpal-approved.png",
              caption: "Approved: celebratory confirmation state with immediate Upgrade or Spend Now paths",
            },
            {
              step: "05",
              image: "/credpal/credpal-home.png",
              caption: "Active Dashboard: live balance, credit score, and recent transactions confirm the product is real and working",
            },
          ],
        },
        {
          title: "Shop & Pay Later Flow",
          description: "The end-to-end BNPL journey, from browsing merchant partners to selecting a payment method and confirming the instalment split. Designed around instalment-first pricing to normalise deferred payment as a smart, not desperate, choice.",
          steps: [
            {
              step: "01",
              image: "/credpal/credpal-shop.png",
              caption: "Browse: partner logos and instalment pricing lead, making credit feel aspirational",
            },
            {
              step: "02",
              image: "/credpal/credpal-products.png",
              caption: "Products: instalment amount shown alongside full price on every card",
            },
            {
              step: "03",
              image: "/credpal/credpal-payment-modal.png",
              caption: "Payment Modal: wallet balance shown with a clear 'Fund cash wallet' path when balance is low",
            },
            {
              step: "04",
              image: "/credpal/credpal-cash.png",
              caption: "Cash Wallet: wallet balance, bank details, and quick actions confirm available funds before checkout",
            },
          ],
        },
      ],
    },

    outcomes: {
      headline: "Design foundations that scaled to $15M and 350,000+ users.",
      metrics: [
        {
          value: "350K+",
          label: "Users on the platform",
          context: "Scaled on the foundations built during this engagement",
        },
        {
          value: "$15M",
          label: "Raised post-engagement",
          context: "March 2022 debt and equity round to scale across Africa",
        },
        {
          value: "2",
          label: "Core products shipped",
          context: "Credit card system and cash wallet, from zero infrastructure",
        },
        {
          value: "40+",
          label: "Screens delivered",
          context: "End-to-end flows across onboarding, credit, wallet, and repayment",
        },
      ],
      body: "The design I built at CredPal didn't just ship. It scaled. When the company raised $15M in March 2022 and began expanding its user base toward 350,000+, the product those users experienced was built on the components, flows, and interaction patterns I established. That longevity is the metric I care most about: work that holds up when someone else takes it forward, at a scale you never anticipated when you built it.",
    },

    reflection: {
      headline: "What building a fintech product alone, from zero, actually teaches you.",
      body: [
        "Being the sole designer at an early-stage fintech startup is one of the most complete design experiences I've had. Every decision is yours, which is clarifying in a way that team design never quite replicates. There's no one to defer to, no senior designer to sanity-check your instincts. You learn fast what matters, because the cost of getting it wrong is immediate and visible.",
        "Designing for first-time credit users fundamentally changed how I think about financial anxiety as a design problem. Every screen that surfaced a fee clearly, every repayment flow that showed the exact debit amount before confirming, every loading state that explained what was happening. These weren't just UX polish. They were direct interventions in a user's threat response. That shifted my design success metric from task completion to emotional state.",
        "The component library I built under startup timeline pressure taught me a discipline I've carried into every project since: build for reuse from the first element, or pay the technical design debt compounded. The library I shipped in four months at CredPal outlasted my engagement by years. That's the kind of leverage that only comes from treating design systems as infrastructure, not decoration.",
      ],
    },

    prevSlug: "hydrogen",
    nextSlug: "invester",
  },

  {
    slug: "invester",
    thumbnail: "/thumbnails/invester.jpg",
    company: "Invester",
    role: "Product Designer",
    period: "2024",
    location: "Personal Project · United Kingdom",
    category: "Personal Project · Mobile · Investing",
    tagline: "I designed the investment app I needed to exist. Then I designed it fifty-six times, until it was right.",
    summary:
      "There is a kind of wealth that hides in plain sight, patient, waiting, accessible to anyone with the discipline to reach for it. Most people don't reach. Not because they lack the means, but because the door is locked behind language: bid-ask spreads and portfolio allocations and P/E ratios, the private vocabulary of a system that never asked whether you understood it. In 2024, I built the door. Invester is a stock investment app, but what it really is, at its core, is a translation: the stock market, rendered human.",
    color: "bg-neutral-900",
    accentHex: "#F5F5F5",
    mobileApp: true,
    heroImages: [
      "/invester/home-v1.png",
      "/invester/detail-v1.png",
      "/invester/buy.png",
    ],
    tools: ["Figma", "FigJam", "Notion"],
    platform: ["iOS", "Android"],

    challenge: {
      headline: "The velvet rope was never made of money. It was made of friction.",
      body: [
        "Ask a young professional in Lagos or London why they don't invest in stocks, and they will not say 'I can't afford it.' Robinhood proved that argument hollow years ago. What they will say, if you press them, is something closer to: 'I don't know how.' Or, more honestly: 'The apps I've tried didn't feel like they were for me.' That feeling, of being technologically present but experientially excluded, is the design problem I wanted to solve.",
        "The brief I wrote for myself was precise and merciless: design a mobile investment app that a twenty-three-year-old with no financial background could open on a Monday morning, navigate to a buying decision, and execute a trade (confidently, correctly, without a single moment of doubt) in under three taps. Not because three taps is a magic number, but because anything more signals a designer who didn't care enough to simplify.",
        "The constraint was the medium: a smartphone. Six inches of glass. No tutorials. No onboarding that runs ten screens deep. No glossary modal tucked behind a question mark icon. Just clarity, from the first pixel to the last.",
      ],
    },

    research: {
      headline: "Before the first wireframe, I interviewed the market's most important user: the person it had failed.",
      body: [
        "I didn't begin with competitive analysis, though that came. I began with conversations: with colleagues, with friends who earned well and saved poorly, with people who had downloaded Robinhood once and never opened it again. What I was collecting wasn't just data. It was the texture of a relationship gone wrong between people and money, and I needed to understand it at a cellular level before I could redesign it at a pixel level.",
        "I studied every major investing app in the market: Robinhood, Trading 212, Public, Bamboo, Trove. I noted what they did brilliantly and what they assumed, specifically what prior knowledge they required the user to arrive with. The assumption list was long. They assumed vocabulary. They assumed intent. They assumed the user had already crossed some invisible threshold of financial confidence. I designed for the user standing at that threshold, not yet across it.",
      ],
      insights: [
        "The barrier wasn't money. Users cited confusion and intimidation as primary blockers, not cost",
        "Most apps required users to feel like investors before they could act like one, so I inverted this entirely",
        "Fractional shares at $1 are not a pricing feature. They are a philosophical reframing of who the market belongs to",
        "Dark mode read as seriousness and trust, and users perceived it as 'a real financial tool, not a game'",
        "The transition from onboarding to the active app was the single most important moment in the product. It needed to feel like crossing a threshold, not loading a screen",
        "Three taps was the constraint I refused to compromise, and every flow was rebuilt until it passed",
      ],
    },

    process: {
      headline: "Design as cartography: drawing the map before the territory exists.",
      body: [
        "I work differently on personal projects. There's a quality of attention that emerges when no one is watching, when the work has no client and no deadline, when the only brief is your own standard. I began with paper, not Figma, not wireframes, but actual pencil on actual paper, sketching the architecture of the experience the way an architect sketches a building they believe in: slowly, precisely, with full awareness that every choice is load-bearing.",
        "The central structural decision came early: the app would have two visual worlds. The onboarding world, where the user is still a guest, still being welcomed, would be light, open, generous. White space as invitation. Then, at the moment the user crosses from guest to investor, the visual language would shift: deep night mode, dark teal, the measured glow of a financial tool that takes itself seriously. The contrast was not stylistic. It was architectural. It was the design equivalent of walking through a door.",
      ],
      steps: [
        {
          title: "Three-Tap Constraint",
          description:
            "Defined the core product philosophy before a single screen was designed: any user should be able to complete a purchase from the home screen in three taps. Every subsequent decision was stress-tested against this constraint. Flows that failed it were rebuilt until they passed.",
        },
        {
          title: "Emotional Journey Mapping",
          description:
            "Mapped the full emotional arc of the user, from curious stranger to verified investor to active portfolio holder, and assigned each phase a distinct visual and interactive register. The journey wasn't just a flow; it was a character arc.",
        },
        {
          title: "Dual-World Visual System",
          description:
            "Designed two complete visual themes: a clean light mode for onboarding and a rich dark mode for the active app, unified by a single design system with shared tokens, spacing rules, and component logic. The contrast between worlds is intentional and cinematic.",
        },
        {
          title: "Component Architecture",
          description:
            "Built a complete component library from scratch: card patterns, chart components, input states, navigation elements, empty states, loading skeletons, success moments, and error handling, all designed to work across both themes without duplication.",
        },
        {
          title: "KYC as Ceremony",
          description:
            "Designed the identity verification flow (country selection, document upload, selfie capture, PIN creation), not as a regulatory obstacle but as a rite of passage. Each step was framed as progress, not compliance. The success screen was designed to feel like an arrival, not a form submission.",
        },
        {
          title: "Trade Flow Obsession",
          description:
            "The buy/sell flow was iterated more than any other part of the product. Every word on every button was interrogated. The quick-percentage selectors (10%, 20%, 50%, 70%, 100%) were a late addition that transformed the experience. Suddenly the interface was anticipating the user's thinking.",
        },
      ],
    },

    solution: {
      headline: "Fifty-six screens. One promise, kept.",
      body: [
        "What emerged from the process was a product with two souls, and that duality was the point. Invester doesn't try to look the same in every context. It knows where it is. The onboarding world is white and still, like a well-lit room before the party starts. The app world is dark and precise, like a trading floor at three in the morning: serious, capable, electric with quiet potential. Between them, a threshold: the moment you go from guest to investor. I spent a disproportionate amount of time on that transition, because that's the moment the product earns or loses the user's trust.",
        "The buy flow is the product's thesis made tangible. You select an asset. You enter an amount, or tap a percentage chip, because the best interfaces read your mind. You confirm. The order is received. Three taps. Free. No minimum that intimidates. No jargon that excludes. Just the market, opened.",
      ],
      screens: [
        {
          label: "The Dashboard",
          description:
            "Total asset value, weekly performance chart, portfolio holdings, and watchlist, all above the fold, all immediately meaningful. The dashboard doesn't make you look for your money. It shows it to you first.",
          image: "/invester/home-v1.png",
        },
        {
          label: "Stock Detail",
          description:
            "Live price, percentage change, interactive time-range chart, and the definitive pair: Buy and Sell. Every detail a serious investor needs; nothing an inexperienced one has to fear.",
          image: "/invester/detail-v1.png",
        },
        {
          label: "Portfolio View",
          description:
            "Holdings at a glance: each position with its current value and daily change, coloured by performance. Green means the decision was right. The design never lets you forget that.",
          image: "/invester/portfolio-v1.png",
        },
        {
          label: "The Trade",
          description:
            "Buy or Sell, toggled at the top. Cash balance surfaced immediately. No hunting for it. Asset selected. Amount entered. Percentage chips as shortcuts. Continue. Three taps.",
          image: "/invester/buy.png",
        },
        {
          label: "Order Confirmed",
          description:
            "The success state is the product's most important emotional moment. I designed it to feel like a ceremony: the checkmark, the sparkle, the receipt: quantity, price, fee (Free), total. An investment made. A threshold crossed.",
          image: "/invester/success.png",
        },
        {
          label: "The Door",
          description:
            "The first screen in dark mode: a phone floating in deep space, the product previewed inside it, three clean sign-in options below. This is the moment the guest becomes an investor. I designed it to feel like an entrance.",
          image: "/invester/get-started.png",
        },
      ],
      flows: [
        {
          title: "Onboarding: Light to Dark",
          description:
            "The three-screen onboarding sequence that sets the product's emotional register: light, open, inviting. Then the threshold: 'Welcome to Invester.' The shift to dark mode is the product's single most deliberate design decision.",
          steps: [
            {
              step: "01",
              image: "/invester/onboarding-1.png",
              caption:
                "The first frame: 'The Simplest Way to Invest.' A portfolio preview materialises above the promise. No jargon. No barrier. Just the product, showing its hand.",
            },
            {
              step: "02",
              image: "/invester/onboarding-2.png",
              caption:
                "The second frame. The value proposition deepens. Real stocks. Real numbers. The product reveals itself as serious without becoming intimidating.",
            },
            {
              step: "03",
              image: "/invester/get-started.png",
              caption:
                "The threshold: 'Welcome to Invester.' The world goes dark. The guest becomes an investor. Sign in with Email, Apple, or Google.",
            },
          ],
        },
        {
          title: "Buy Flow: Asset to Ownership",
          description:
            "The product's thesis made tangible: from browsing a stock to owning a fraction of it in three deliberate taps. Every screen removes a question the user might have had. None add one.",
          steps: [
            {
              step: "01",
              image: "/invester/detail-v1.png",
              caption:
                "Stock Detail: live price, interactive chart, and the decision point: Buy or Sell. The investor makes their call here.",
            },
            {
              step: "02",
              image: "/invester/buy.png",
              caption:
                "The Trade: cash balance surfaced, asset selected, amount entered. Quick-percentage chips anticipate the decision. No friction between intention and action.",
            },
            {
              step: "03",
              image: "/invester/confirm.png",
              caption:
                "Confirm Order: the final review before commitment. Total, fee (Free), market timing. A pause designed to build confidence, not doubt.",
            },
            {
              step: "04",
              image: "/invester/success.png",
              caption:
                "Buy Order Received: quantity, price, fee, total. A success state designed as ceremony. An investment made. A life, quietly changed.",
            },
          ],
        },
      ],
    },

    outcomes: {
      headline: "What fifty-six screens add up to.",
      metrics: [
        {
          value: "56",
          label: "Screens designed",
          context: "Across the full product arc: onboarding, KYC, home, markets, portfolio, trading, support, settings",
        },
        {
          value: "2",
          label: "Visual worlds",
          context: "Light-mode onboarding and dark-mode app, unified by a single design system",
        },
        {
          value: "3",
          label: "Taps to trade",
          context: "From the home screen to a confirmed buy order, the constraint that shaped everything",
        },
        {
          value: "$1",
          label: "Minimum investment",
          context: "The founding idea. The number that unlocks the market for everyone.",
        },
      ],
      body: "Invester was never meant to scale. It was meant to prove something: that the distance between a person and their first investment can be measured not in dollars, but in design decisions. Fifty-six screens say it can be done in three taps, with as little as a dollar, by anyone with a phone and the desire to begin. That proof is the outcome. Everything else is detail.",
    },

    reflection: {
      headline: "What designing for yourself, alone, without a brief, actually teaches you.",
      body: [
        "Personal projects are the most honest test of a designer's convictions. Without a client to advocate for the work, without a deadline to sharpen the decisions, without a team to share the uncertainty with, every choice you make is a direct expression of what you believe design should do. Invester taught me that I believe design should remove the reason not to start.",
        "The most instructive moment in the project came early: when I realised that the three-tap constraint wasn't a product decision. It was a moral one. Complexity in a financial product isn't just a UX failure. It is, in a very real sense, a form of exclusion. Every additional step in the buy flow is a question the user might not be able to answer, a moment where they might decide the market isn't for them. Simplicity, here, is solidarity.",
        "I have since carried this thinking into every client product I've worked on. The question isn't: 'Is this design correct?' It's: 'Is this design kind?' Invester was where I learned to ask the right question.",
      ],
    },

    prevSlug: "credpal",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getAllSlugs(): string[] {
  return caseStudies.map((cs) => cs.slug);
}

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}
