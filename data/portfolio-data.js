/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — EDIT EVERYTHING ABOUT YOUR PORTFOLIO HERE
 * ============================================================================
 * Swap your name, role, bio, UI/UX journey chapters, product case studies,
 * testimonials, and links in this single file. No build step required.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brandMark: "IAS",
    name: "Ishwar Ashutosh Sonwani",
    role: "UI/UX & Product Designer | Front-End Development & Vibe Coding",
    location: "Bilaspur, Chhattisgarh, India",
    availability: "Open to UI/UX, Product Design & Front-End collaborations",
    email: "ashu.son098@gmail.com",
    phone: "+91 8982799457",
    languages: "English, Hindi",
    resumeUrl: "./assets/Ishwar_Ashutosh_Sonwani_CV.pdf",
    heroDisplayTitle: "HI, I’M ASHUTOSH",
    heroBioUppercase: "UI/UX & Product Designer | Front-End Development & Vibe Coding",
    heroHeadlineLead: "Shaping quiet,",
    heroHeadlineAccent: "high-leverage",
    heroHeadlineTail: "digital products.",
    heroSummary:
      "UI/UX and Product Designer with a Bachelor of Engineering in Computer Science & Engineering and hands-on experience in visual design, digital content production, front-end development, and software testing. Combines user-centered design principles with technical proficiency in HTML5, CSS3, Bootstrap, ASP.NET, and AI-assisted prototyping (vibe coding) to translate product requirements into intuitive, responsive digital experiences and design-to-code workflows.",
    stats: [
      { value: "6+", label: "End-to-End Client Projects" },
      { value: "2016→26", label: "Creative & UX Evolution" },
      { value: "B.E. CSE", label: "Engineering + Design Bridge" }
    ],
    socials: [
      { label: "Email", url: "mailto:ashu.son098@gmail.com", handle: "ashu.son098@gmail.com" },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/ishwar-ashutosh-sonwani-3464b1102",
        handle: "/in/ishwar-ashutosh-sonwani"
      },
      { label: "Phone", url: "tel:+918982799457", handle: "+91 8982799457" }
    ]
  },

  /**
   * About Me Section (Revolving around Product Design, PDF Skills & Case Study Focus Areas)
   */
  about: {
    avatarImage: "./assets/ashutosh-portrait.jpg",
    avatarAlt: "Portrait of Ishwar Ashutosh Sonwani",
    titleLead: "Designing intuitive products",
    titleAccent: "from discovery to code.",
    bio: "UI/UX & Product Designer based in Bilaspur, Chhattisgarh, India with a B.E. in Computer Science & Engineering. Blending visual craft, responsive front-end development, and AI-assisted vibe coding to turn complex ideas into intuitive digital products.",
    facts: [
      { label: "CURRENT PLACE", value: "Bilaspur, Chhattisgarh, India" },
      { label: "SPEAKS", value: "English, Hindi" },
      { label: "EDUCATION", value: "B.E. Computer Science & Eng." },
      { label: "UX CREDENTIAL", value: "Foundations of UX Design" }
    ],
    focusAreas: [
      {
        caseId: "pvna-group",
        kicker: "CASE 01 · ENTERPRISE",
        title: "Product Discovery",
        desc: "OEM component discovery & 25-hotspot vehicle web."
      },
      {
        caseId: "bitloom-web",
        kicker: "CASE 02 · AI & SAAS",
        title: "Responsive AI Web",
        desc: "AI & Creatio positioning across desktop and mobile."
      },
      {
        caseId: "royal-palace",
        kicker: "CASE 03 · HOSPITALITY",
        title: "Web & Ordering",
        desc: "Catering web tiers paired with mobile food ordering."
      }
    ],
    skillGroups: [
      {
        id: "ux",
        label: "Product & UX",
        items: [
          "UI/UX Design",
          "Product Design",
          "User-Centered Design",
          "Interaction Design",
          "Wireframing",
          "Prototyping",
          "Usability Testing",
          "Visual Design"
        ]
      },
      {
        id: "tools",
        label: "Creative Tools",
        items: ["Figma", "Adobe Photoshop", "Adobe Lightroom", "Adobe After Effects", "Blender"]
      },
      {
        id: "frontend",
        label: "Front-End Web",
        items: ["HTML5", "CSS3", "Bootstrap", "ASP.NET", "Responsive Web Design"]
      },
      {
        id: "ai",
        label: "AI & Vibe Coding",
        items: ["Vibe Coding", "AI-Assisted Prototyping", "Design-to-Code Workflows"]
      }
    ]
  },

  /**
   * Interactive Hero Spec Tabs (showcases your core product pillars)
   */
  atelierPillars: [
    {
      id: "systems",
      code: "01",
      tabLabel: "Systems",
      title: "Tokenized Craft at Scale",
      description:
        "Bridging Figma variables directly to production CSS tokens so visual rhythm, contrast, and interaction physics never drift in engineering handoff.",
      tokens: [
        { name: "--surface-obsidian", value: "#0C0C0C" },
        { name: "--accent-orchid", value: "#E056D2" },
        { name: "--motion-spring", value: "cubic-bezier(0.22, 1, 0.36, 1)" }
      ]
    },
    {
      id: "research",
      code: "02",
      tabLabel: "Research",
      title: "Evidence Before Aesthetics",
      description:
        "Every interface starts with contextual inquiry, task-completion mapping, and friction audits—making sure we solve the sharpest user pain first.",
      tokens: [
        { name: "Interviews", value: "40+ founder & operator sessions" },
        { name: "Validation", value: "Moderated prototype usability" },
        { name: "Signal", value: "Time-to-value & error recovery" }
      ]
    },
    {
      id: "motion",
      code: "03",
      tabLabel: "Motion",
      title: "Tactile Spatial Continuity",
      description:
        "Choreographed micro-interactions that orient the user, explain state transitions, and respect reduced-motion accessibility from day one.",
      tokens: [
        { name: "Feedback", value: "< 120ms tactile response" },
        { name: "Transitions", value: "Shared-axis drawer choreography" },
        { name: "A11y", value: "WCAG AA + Reduced Motion safe" }
      ]
    }
  ],

  /**
   * UI/UX & Creative Experience Chapters (2026 -> Previous)
   */
  journey: [
    {
      id: "exp-1",
      year: "09/2022 — 12/2026",
      era: "Current Focus",
      category: "product",
      role: "UI/UX & Product Designer",
      company: "Freelance",
      title: "Leading end-to-end UX strategy, design systems & front-end prototyping",
      mindsetShift: "From screens alone → full-lifecycle product strategy, research validation & engineering-ready handoff.",
      summary:
        "Combining my Computer Science & Engineering background with years of visual craft to lead end-to-end UX strategy across 6+ client projects—from discovery research and interactive prototypes to design systems, front-end implementation, and AI-assisted vibe coding.",
      highlights: [
        "Led end-to-end UX strategy for 6+ client projects, from discovery research through to deployment and launch",
        "Designed interactive prototypes and design systems for stakeholders, accelerating sign-off and handover",
        "Conducted user research studies to validate product decisions and user satisfaction",
        "Streamlined design handoffs so engineering teams could build with fewer clarifying questions"
      ],
      tools: ["End-to-End UX", "Design Systems", "User Research", "Front-End & Vibe Coding"]
    },
    {
      id: "exp-2",
      year: "09/2021 — 09/2022",
      era: "Product & Motion",
      category: "motion",
      role: "UI/UX & Visual Designer",
      company: "PAID Network India",
      title: "Designing Web3 launchpad interfaces & engagement-driven motion",
      mindsetShift: "From static brand visuals → interactive product UI, motion, and digital storytelling.",
      summary:
        "Stepped into dedicated digital product and web UI design—combining high-impact landing pages, crypto launchpad workflows, and motion design to elevate user engagement.",
      highlights: [
        "Designed webpages, landing pages, and crypto launchpad UI experiences",
        "Crafted motion design and animations for boosting user engagement",
        "Supported digital communication through creative assets and visual storytelling"
      ],
      tools: ["UI/UX Design", "Crypto Launchpad UI", "Motion & Animation", "Landing Pages"]
    },
    {
      id: "exp-3",
      year: "08/2019 — 02/2020",
      era: "Visual Production",
      category: "visual",
      role: "Digital Image Specialist",
      company: "FewDot Creative Solutions",
      title: "Mastering high-precision visual production at scale",
      mindsetShift: "From one-off artwork → systematic visual consistency across live digital platforms.",
      summary:
        "Partnered on digital image production pipelines where consistency, speed, and presentation quality directly impacted how users browsed food listings online.",
      highlights: [
        "Created and edited menu imagery for Zomato as a creative production partner",
        "Prepared digital images for consistent visual presentation across food listings"
      ],
      tools: ["Image Editing", "Menu Production", "Visual Consistency", "Zomato Partner"]
    },
    {
      id: "exp-4",
      year: "2016 — 08/2021",
      era: "Creative Foundation",
      category: "visual",
      role: "Freelance Photographer & Designer",
      company: "Self-Employed",
      title: "Building a visual storytelling & brand identity foundation",
      mindsetShift: "From client briefs → translating business needs into cohesive visual deliverables.",
      summary:
        "Delivered photography and visual design services for individuals and businesses—building strong instincts for composition, typography, brand identity, and client collaboration.",
      highlights: [
        "Designed logos and brand identities for clients including UGO Travel Services and Anjali Mansions Pvt. Ltd",
        "Created posters, social media graphics, and promotional content for United Music",
        "Worked directly with clients to understand requirements and translate them into visual deliverables"
      ],
      tools: ["Photography", "Brand Identity", "Logo Design", "Posters & Social Media"]
    }
  ],

  /**
   * Selected Product Design Case Studies
   */
  caseStudies: [
    {
      id: "pvna-group",
      number: "01",
      title: "PVNA Group Enterprise Web",
      subtitle: "Multi-segment automotive B2B website & interactive 25-hotspot component explorer",
      category: "Automotive B2B · Enterprise Web",
      year: "2025—26",
      role: "Lead UI/UX & Product Designer",
      timeline: "Freelance End-to-End",
      team: "Freelance · Client Stakeholders",
      accent: "#14b14b",
      coverImage: "./assets/case-pvna-hero.png",
      wireframeImage: "./assets/case-pvna-wireframe.png",
      finalUiImage: "./assets/case-pvna-products.png",
      tags: ["Information Architecture", "B2B Product Discovery", "Enterprise UI"],
      metrics: [
        { value: "9+", label: "Page templates designed" },
        { value: "4", label: "Vehicle segments" },
        { value: "25+", label: "Interactive vehicle hotspots" }
      ],
      overview:
        "PVNA Group (Padmini VNA Mechatronics Ltd.), a 'Make in India' sustainable auto-components manufacturer operating since 1991 and supplying global OEMs such as Lamborghini, Hyundai, Porsche, Honda, BMW, and Ford, needed a cohesive web redesign uniting corporate storytelling, ESG/CSR reporting, and technical product discovery.",
      researchInsights: [
        {
          title: "Segment-first OEM discovery",
          detail:
            "Procurement and engineering visitors filter first by vehicle category (Passenger, Two-Three Wheeler, Commercial, Tractor/Off Road) before narrowing down by powertrain (EV, Hybrid, ICE, Sensors)."
        },
        {
          title: "Spatial context for hardware specs",
          detail:
            "Static component lists lacked physical context—anchoring parts onto an interactive x-ray vehicle wireframe makes locating valves, actuators, and pumps immediate."
        },
        {
          title: "Trust paired with clean-mobility positioning",
          detail:
            "Surfacing OEM partnerships, Great Place to Work recognition, and sustainability milestones early builds B2B credibility without crowding technical catalogs."
        }
      ],
      wireframeNotes: {
        beforeTitle: "V1 Low-Fi Wireframe: Segment IA & Hotspot Schematic",
        beforeDesc:
          "Mapped low-fidelity page hierarchy pairing vehicle segment selectors, an interactive 25-pin chassis schematic, and powertrain component filters prior to visual styling.",
        afterTitle: "Shipped UI: Hotspot Explorer & Powertrain Catalog",
        afterDesc:
          "Combined the interactive wireframe above breadcrumb navigation and All / EV / Hybrid / ICE / Agnostic / Sensors filters for rapid component lookup."
      },
      decisions: [
        "Architected a dual-tier header separating corporate pages (About PVNA, PR & Media, Careers) from direct vehicle-segment entry points.",
        "Crafted a deep petrol-teal (#0E232D) and mobility-green (#14B14B) visual system in Proxima Nova to give hardware photography and wireframes crisp contrast.",
        "Designed an interactive radial EV/segment selector on the homepage alongside the 25-pin wireframe explorer on Product Listing.",
        "Systematized 9+ responsive page templates—Homepage, Company Profile, Sustainability, CSR, Newsroom, Careers, Product Listing, and Contact Us."
      ],
      outcome:
        "Unified PVNA Group's corporate and catalog experience across 9+ full-page templates and 4 vehicle segments, delivering an engineering-ready Figma system tailored for OEM buyers and global stakeholders."
    },
    {
      id: "bitloom-web",
      number: "02",
      title: "Bitloom AI & Creatio Web",
      subtitle: "Responsive AI solutions & no-code CRM agency platform designed across desktop and mobile",
      category: "AI & SaaS Agency · Responsive Web",
      year: "2025—26",
      role: "Lead UI/UX & Responsive Designer",
      timeline: "Freelance End-to-End",
      team: "Freelance · Bitloom Stakeholders",
      accent: "#2563eb",
      coverImage: "./assets/case2/case2_hero.png",
      wireframeImage: "./assets/case2/case2_overview2.png",
      finalUiImage: "./assets/case2/case2_ai_solutions.png",
      platformMockup: {
        desktopImage: "./assets/case2/case2_hero.png",
        desktopAlt: "Bitloom desktop hero with floating pill navbar and Free Automation Audit CTA",
        mobileImage: "./assets/case2/case2_mockup2.png",
        mobileAlt: "Bitloom responsive mobile technology stack screen",
        mobileStudioImage: "./assets/case2/case2_mobile_studio.jpg",
        mobileStudioAlt: "Bitloom technology stack and Why Bitloom screens in dual 3D titanium smartphone studio mockup",
        desktopScreens: [
          {
            label: "Hero & Nav",
            src: "./assets/case2/case2_hero.png",
            url: "bitloom.ai"
          },
          {
            label: "AI Capabilities",
            src: "./assets/case2/case2_ai_solutions.png",
            url: "bitloom.ai/solutions"
          },
          {
            label: "Why Bitloom",
            src: "./assets/case2/case2_overview2.png",
            url: "bitloom.ai/why-bitloom"
          },
          {
            label: "Services",
            src: "./assets/case2/case2_overview.png",
            url: "bitloom.ai/services"
          }
        ],
        mobileScreens: [
          { label: "Mobile Hero", src: "./assets/case2/case2_mockup2.png" },
          { label: "Service Cards", src: "./assets/case2/case2_mockup.png" },
          { label: "Why Bitloom & KPIs", src: "./assets/case2/case2_mockup1.png" }
        ]
      },
      tags: ["Responsive Web", "AI Positioning", "Multi-Platform UI"],
      metrics: [
        { value: "2", label: "Platforms (Desktop + Mobile)" },
        { value: "4", label: "Core AI capability pillars" },
        { value: "50+", label: "Projects proof-point section" }
      ],
      overview:
        "Bitloom, a technology consultancy specializing in Creatio no-code CRM implementation, AI solutions, and IT modernization, needed a modern dark-mode web experience across desktop and mobile that communicates futuristic authority while guiding enterprise visitors straight to a Free Automation Audit.",
      researchInsights: [
        {
          title: "Immediate service clarity over jargon",
          detail:
            "Enterprise buyers evaluate agencies within seconds—splitting offerings into three crisp pillars (Creatio Implementation, AI Solutions, IT Services) reduces cognitive friction."
        },
        {
          title: "Conversion anchor in persistent navigation",
          detail:
            "Keeping the electric-blue 'Get Free Automation Audit' CTA pinned in a floating pill header maintains conversion momentum across both desktop and mobile."
        },
        {
          title: "Trust metrics structured for mobile scanning",
          detail:
            "Converting the 4-column desktop proof bar (50+ Projects Delivered, 98% Client Satisfaction, 12+ Verticals, 24/7 Support) into a 2×2 mobile grid preserves legibility on 390px screens."
        }
      ],
      wireframeNotes: {
        beforeTitle: "V1 Low-Fi Wireframe: Responsive AI Grid & Proof Bar",
        beforeDesc:
          "Blocked out desktop and 390px mobile wireframes with floating pill navigation, hero value block, 4-column proof bar, and 2×2 AI capability bento cards.",
        afterTitle: "AI Capability Grid: Interactive Focus States",
        afterDesc:
          "Designed a 4-card AI matrix (Intelligent Automation, AI Assistants, Predictive Analytics, Data Intelligence) paired with a full-width AI-First differentiation callout."
      },
      decisions: [
        "Crafted a floating translucent pill navigation bar (Brand | Links | Primary Audit CTA) that collapses cleanly into a mobile pill + hamburger trigger.",
        "Paired editorial italic typography ('embrace the future') with glowing midnight-blue & violet gradients to position Bitloom as an AI-first partner.",
        "Built modular bordered bento cards with high-contrast iconography so 3-column and 4-column desktop layouts stack cleanly into single-column mobile cards.",
        "Designed cross-platform consistency across 1440px desktop and 390px mobile breakpoints without sacrificing visual atmosphere or CTA prominence."
      ],
      outcome:
        "Delivered a cohesive cross-platform UI system for Bitloom spanning hero storytelling, Creatio & AI capability showcases, trust metrics, and mobile-first responsive layouts."
    },
    {
      id: "royal-palace",
      number: "03",
      title: "Royal Palace Web & App",
      subtitle: "Hospitality brand website, catering tiers & mobile food ordering experience",
      category: "Hospitality · Website & WebApp",
      year: "2025—26",
      role: "Lead UI/UX & Product Designer",
      timeline: "Freelance End-to-End",
      team: "Freelance · Restaurant Stakeholders",
      accent: "#d97706",
      coverImage: "./assets/case3/case3_web_catering.png",
      wireframeImage: "./assets/case3/case3_app_listing.png",
      finalUiImage: "./assets/case3/case3_app_listing_final.jpg",
      platformMockup: {
        platformHeadline: "Website & Mobile Ordering WebApp",
        desktopTabLabel: "Website (3×)",
        mobileTabLabel: "WebApp (3×)",
        desktopImage: "./assets/case3/case3_web_catering.png",
        desktopAlt: "Royal Palace Indian Cuisine catering services website",
        mobileImage: "./assets/case3/case3_app_listing_final.jpg",
        mobileAlt: "Royal Palace mobile food ordering menu with Indian dishes",
        desktopScreens: [
          {
            label: "Catering & Packages",
            src: "./assets/case3/case3_web_cateringservices.png",
            url: "royalpalacecuisines.com/catering"
          },
          {
            label: "Food Menu",
            src: "./assets/case3/case3_web_foodmenu.png",
            url: "royalpalacecuisines.com/menu"
          },
          {
            label: "Our Story",
            src: "./assets/case3/case3_web_our_story.png",
            url: "royalpalacecuisines.com/about"
          }
        ],
        mobileScreens: [
          { label: "Menu & Discovery", src: "./assets/case3/case3_app_listing_final.jpg" },
          { label: "Dish & Spice Slider", src: "./assets/case3/case3_app_productdetails_final.jpg" },
          { label: "Cart & Promo Checkout", src: "./assets/case3/case3_app_cart_final.jpg" }
        ]
      },
      tags: ["Restaurant Web", "Ordering WebApp", "Catering UX"],
      metrics: [
        { value: "2", label: "Surfaces (Website + WebApp)" },
        { value: "3", label: "Catering package tiers" },
        { value: "6", label: "Menu & order categories" }
      ],
      overview:
        "Royal Palace, an established Indian restaurant and 300+ guest catering venue in White Plains, NY, needed two complementary digital experiences: a warm editorial website showcasing its heritage, menu, and tiered catering packages alongside a fast mobile ordering webapp for direct delivery and pickup.",
      researchInsights: [
        {
          title: "Dual customer intents require distinct journeys",
          detail:
            "Event planners booking weddings or corporate catering look for guest minimums and Bronze/Silver/Gold packages, while hungry local diners want instant delivery/pickup toggles and dish customization."
        },
        {
          title: "Visual appetite drives mobile add-to-cart",
          detail:
            "Replacing early grey-box wireframes with vibrant photography of Paneer Tikka, Pakora Platter, Chicken Tikka, and Lamb Seekh Kabab—paired with veg indicators and a Mild-to-Hot spice slider—makes ordering intuitive."
        },
        {
          title: "Heritage storytelling builds catering trust",
          detail:
            "Highlighting the founding family story and 20+ year White Plains legacy inside traditional mihrab-inspired frames differentiates Royal Palace from generic delivery listings."
        }
      ],
      wireframeNotes: {
        beforeTitle: "V1 Low-Fi Wireframe: Catering Web & Mobile Menu",
        beforeDesc:
          "Sketched side-by-side catering tier architecture (Bronze, Silver, Gold) alongside mobile delivery/pickup controls, category tabs, dish cards, and sticky cart bar.",
        afterTitle: "Populated Ordering UI: Dish Photography & Copy",
        afterDesc:
          "Paired authentic Indian cuisine photography with dish-specific descriptions, saffron/maroon brand accents, and one-tap cart additions."
      },
      decisions: [
        "Designed a dual-surface ecosystem uniting a burgundy-cream-gold heritage website with a snappy saffron-gold mobile ordering webapp.",
        "Structured catering decision-making into Bronze ($25/person), Silver ($35/person), and Gold ($50/person) comparison cards with clear minimum guest counts.",
        "Added a tactile Mild-to-Hot spice selector inside the dish detail sheet and transparent promo-code & delivery fee breakdown in My Cart.",
        "Organised menu browsing across Appetizers, Curries, Biryani & Rice, Tandoor, Breads, and Desserts with clear dietary veg badges."
      ],
      outcome:
        "Delivered a unified digital hospitality suite for Royal Palace spanning storytelling, tiered event catering inquiries, and end-to-end mobile food ordering."
    }
  ]
};
