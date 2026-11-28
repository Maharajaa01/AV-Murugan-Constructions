export type PortfolioCategory = 'all' | 'residential' | 'villas' | 'commercial' | 'interior';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  eyebrow?: string;
  tags?: string[];
  highlights?: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  areaSqFt: string;
  completedYear: string;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
  specifications: string[];
  structuralSystem: string;
  duration: string;
}

export interface ExecutionGrade {
  id: 'essential';
  label: string;
  rate: number;
  summary: string;
  specs: string[];
}

export const HERO_IMAGE = '/src/assets/images/hero_luxury_villa_1795876717949.jpg';

export const HERO_METRICS = [
  {
    id: 'buildings',
    value: '25+',
    unit: 'Completed',
    description: 'Buildings Constructed (2019 – Present)',
    icon: 'building',
  },
  {
    id: 'experience',
    value: '30+',
    unit: 'Years Mastery',
    description: 'Interior Finishing & Woodcraft Heritage',
    icon: 'compass',
  },
  {
    id: 'pricing',
    value: '₹2,599',
    unit: '/ Sq. Ft.',
    description: 'Transparent, Grade-A Turnkey Construction',
    icon: 'rupee',
  },
] as const;

export const LEADERS = [
  {
    id: 'av-murugan',
    name: 'AV Murugan',
    role: 'Founder · Chief Executive & Managing Director',
    bio: "Spearheading the firm's strategic construction footprint, onsite safety standards, and civil engineering execution since 2019, upholding uncompromised material quality and lifetime structural durability.",
    credentials: ['25+ Structures Executed', 'Civil Planning Head'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBQZwngwvjSW8n8-u7CgMhbrl9AW-f1niZxkAGFDlLRLc1xF11UeJxmpzyiIgfDOP2s_d9FqhgUVuUL3RG0kvmFtwMaudvLdqYxZSboaW0p5rh5srftZAXg25VeadD2RnX86B-ptc0fcoraho57DXKiAhVfp3Sp2KRDluB6TrsNGc559KjaX25i1A9VGtswYuJ_t3NZx7fhnedWRyA8Tjs8ysKU4p6hH_ZHR_2NiWYH',
    imageAlt:
      'AV Murugan, Chief Executive and Managing Director standing in architectural studio with project blueprints',
    initials: 'AVM',
  },
  {
    id: 'jagadeesh',
    name: 'Jagadeesh',
    role: 'Director · Associate Director',
    bio: 'Directing project operations, architectural detailing, multi-trade logistics, and bespoke interior execution, drawing from 30+ years of ancestral finishing and carpentry mastery.',
    credentials: ['30+ Yrs Interior Pedigree', 'Turnkey Operations'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCGXuHI2YDF3E8R3J81YPJarPYgqNPf3-chZrz7cpvrgpNrsllHn_b9SdqsRBe6EDcmvhVlZfw1keUEVwYZrt9N0d0DYDzjMwQawxm-vIj71FsmVxGdG83VDgSU8enYS8UcyRbAXShNto5uu-JW4r3INwMcnRWhgskDOmvuJaEajlyUuTkeFoi-031SfYwZh9UTXEy2ShsqvnzebHP9R2DGAy7agfwiXZ2YACysspnb',
    imageAlt:
      'Jagadeesh, Associate Director inspecting bespoke teakwood paneling and architectural plans',
    initials: 'J',
  },
];

export const CORE_PILLARS = [
  {
    number: '01',
    title: 'Quality First',
    description:
      'We never compromise on reinforced steel grades, river/M-sand standards, and branded cement mixtures. Quality starts deep in the foundation.',
    icon: 'shield',
  },
  {
    number: '02',
    title: 'Transparent Communication',
    description:
      'Clear itemized Bill of Quantities (BOQ), candid stage-wise photography updates, and zero hidden escalations at handover.',
    icon: 'eye',
  },
  {
    number: '03',
    title: 'Customer Satisfaction',
    description:
      'We shape our drawings around your life rhythm and family dynamics, refining spatial configurations until your dream feels completely realized.',
    icon: 'heart',
  },
  {
    number: '04',
    title: 'Timely Project Delivery',
    description:
      'Strict milestone calendars backed by buffer scheduling and synchronized sub-contractor mobilizations avoid costly move-in delays.',
    icon: 'clock',
  },
  {
    number: '05',
    title: 'Professional Workmanship',
    description:
      'Experienced civil supervisors, precision tile setters, and Master Carpentry guilds ensure straight plumb lines and seamless junctions.',
    icon: 'hammer',
  },
  {
    number: '06',
    title: 'Long-Term Relationships',
    description:
      'Our service continues long past keys handover. We remain on call for periodic structural audits, expansions, and maintenance.',
    icon: 'handshake',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'building_construction',
    number: '01',
    title: 'Building Construction',
    description:
      'Full-scale civil construction for luxury independent villas, multi-family residences, and commercial complexes. Soil testing, structural design, RCC framing, and masonry executed with unyielding precision.',
    ctaLabel: 'Book Consultation',
    tags: ['RCC Frame', 'Turnkey Approval', '25+ Delivered'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCiF9Pm495sWG_UAbJi5g3ZSZbkQLYBu5N682GDKcPu8i_PCIBB-kbAX6RVbNJgsGc_LShKEOjoBtQk4yxgoIHvveDJpGtjOCTgr10Bx6RfnRqgVJa_JzbrE5Wran0PrCUxu77SULqQowkp--hH67wB3pKhy_4Yz9Z_e985X3Vko5Wicvjwc9_iozjYZX8OLh_IhlG0awR1wBfhuFMzeMKUjxse6PnU3jLp4WlVQpV6',
    imageAlt:
      'Multi-storey concrete framed residential building under construction with steel rebar reinforcement',
  },
  {
    id: 'interior_decoration',
    number: '02',
    eyebrow: 'Core Heritage · 30+ Years Experience',
    title: 'Interior Decoration & Architectural Styling',
    description:
      'Rooted in over three decades of ancestral woodcraft, modular carpentry, and bespoke interior aesthetics. We curate intimate sensory living spaces: custom furniture, stone cladding, mood lighting design, and personalized architectural textures.',
    ctaLabel: 'Request Interior Blueprint',
    featured: true,
    highlights: [
      'Teakwood & Veneer Craft',
      'Modular Kitchen Ensembles',
      'Imported Stone Inlays',
      'Vastu-Compliant Layouts',
    ],
    image: '/src/assets/images/service_interior_luxury_1795876718889.jpg',
    imageAlt:
      'Luxury living room with fluted teakwood wall paneling, honed marble flooring, and concealed architectural cove lighting',
  },
  {
    id: 'security_services',
    number: '03',
    title: 'Security Services & Automation',
    description:
      'Smart perimeter protection, integrated CCTV networks, smart video door phones, and biometric site access control built directly into the property shell.',
    ctaLabel: 'Explore Security',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAanP-pd7fgjT4FJ2hVyChx6w396xOFCQMW2p32wVpUzWvKvvGYrp-tOBjtumJgvFZU4zcvzA5_Kz53EIf-a3oirP4TRbN1M41HYlgLjhmzok2Mvu4e6QkckzLPE78JKdNUd_x-hEV5ekFQX2uqpSxBiBZNAiZnwy0YCneoCOX_1nE1Q5Elpu7_MxNnHP46DBmKTTLDM2pmMkwNpt5-LpJeUJvt9bdUDMyBhjWpfBQD',
    imageAlt:
      'Modern residential security camera and biometric access system on an architectural compound wall',
  },
  {
    id: 'property_maintenance',
    number: '04',
    title: 'Property Maintenance & Upkeep',
    description:
      "Preventative structural audits, roof elastomeric waterproofing, sump care, and comprehensive civil restoration to protect your asset's capital value.",
    ctaLabel: 'Maintenance Plans',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCvR42B1niIjPhC40mWb-buNS1bGywKVhOGwhWoh8aWWYI21rBO4u_LLvEtnRwNZI0UA8av6NqGH-ZbnLA05b-V7nx4D9Vs310qyNEjXMqPrlGO5Ocspcfv-hz3-_zxpD-oIih8nncyp01Fk3gscnTI0KlHfh_Om8DnMxsOx50SXUPBdeHSWmIAE6e5oFwh5321xvsStth9dL9rHZpdnLrrqFHHoIRvKGmvHoL53fV0',
    imageAlt:
      'Civil engineer inspecting roof waterproofing and structural joint seals on a building terrace',
  },
  {
    id: 'painting_works',
    number: '05',
    title: 'Painting & Surface Textures',
    description:
      'High-durability weather-proof exterior coats, ultra-smooth interior emulsions, Venetian plaster, PU wood coatings, and metallic accent finishes.',
    ctaLabel: 'View Finishes',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD8yCjpZWoIPtjzjXgJTpc2UNkheDKr-nMin89bI30LCs94IvD4750IczkK6LTHnC-DSZdVpzx0VAnH4Hp7D3uC8-4RWT0pmmoxejOVQl4NVB0r5AvJUs0vJipfjr6cubCncwqpPI8kLzA8IHIx4oKJgdSSyGPLg1a6YXBlKXuArYm08FEmOYJsuz3B4hkYmMeGEXJkORCbXRDIuhfgH33sG2tMyUcScYAKuj7MamDq',
    imageAlt:
      'Artisanal finisher applying Venetian plaster texture on an architectural accent wall',
  },
  {
    id: 'false_ceiling',
    number: '06',
    title: 'False Ceiling & Acoustic Profiles',
    description:
      'Saint-Gobain gypsum false ceiling systems, seamless cove lighting channels, wooden rafters, and acoustic dampening for home theatres and master suites.',
    ctaLabel: 'Ceiling Options',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBher5-8RCky7VJMqNTPq-lYXss5xX3O0ihfuUKQIJ_U_7ZjJp3Xcs_kG056dE12My0UNzhZrwOb8Ey-FRkJKkkNlJxPKZhc4DRuXVmfGcRdMt54K8n8QLpo5FwKAL_HjvgHE7vww1zDlQFVXUlyZElMe9twMoUsIn2yMZ8oGoc_W1GiKvPG1WZ2rJ6nVhsl3puIU8Iirn3Leu0hthZfN_89ZP-Fo1FscBeRB7zMF78',
    imageAlt:
      'Contemporary gypsum false ceiling with architectural linear profile lighting and wood baffle details',
  },
  {
    id: 'wood_works',
    number: '07',
    title: 'Wood Works & Joinery',
    description:
      'Teakwood main door frames, termite-treated BWR ply modular wardrobes, fluted timber panelling, vanity units, and custom furniture.',
    ctaLabel: 'Woodcraft Catalog',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAXZroFAaHFqkNu9g8dbg4XBH2wu02tlN0Pn4Hly8nKNDl1W75nsZCHJ0ulk5iKX4NjOzUHE85jD0WFemvNpMaJRSDeMxghpTaSQIzWcveO8GuNVJtDdDiy7u-_G68ACX_UvBnSzKrA597xWbfnYGC32iKSyu2pxidLKpzmDA3D4E9IrSGJHGeQIO8QCGVm3vMx5j485_nClksJ5yWHONd9YiHY1TOt1rL5vMgJ60n-',
    imageAlt:
      'Master carpenter crafting a solid teakwood main entrance double door in a joinery workshop',
  },
  {
    id: 'electrical_works',
    number: '08',
    title: 'Electrical Infrastructure & Smart Grid',
    description:
      'Concealed fire-retardant wiring, surge protection, dual-phase load distribution, smart home automation modules, and inverter backup setups.',
    ctaLabel: 'View Specs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXQKuCdArhHK59ZPbzWakM8AK32BqRFjwmWZN-bYDTR8ry8oLbOj4GA825_kiO5PsNOMSPL3KZm2szYq2jwwS0z9ymZExao7Y-2gP5KD2t9fKneALwI2HrF7Rnu6DToj-ngTF8cHZ69Z-FboGMakO6su5iwPWP_Z41vT_r-vV38E6RdkeaRm2NE1OPbcFrSsl_mjwXmRrYau1yRThSaduBUEXhML-yFDLHgeORmgnW',
    imageAlt:
      'Organized three-phase electrical distribution panel with branded circuit breakers and copper wiring',
  },
  {
    id: 'plumbing_works',
    number: '09',
    title: 'Plumbing & Water Engineering',
    description:
      'Heavy-grade CPVC/UPVC concealed pipe layouts, rainwater harvesting chambers, solar water heater loops, and leak-tested sanitary ware installations.',
    ctaLabel: 'Plumbing Specs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEx2pnRhR8d0Eyk5_N4eAhSJrj5JotyClhh0F2wnHqCRlo4fslcqm892y69RfLfN7q-6H0sNYtAVzONFOf_6TSi-mQIldepXyFjoa5VhhdvdiM2c-vpQOXcnPC-BX9vuagJ9dehiPrhz2_GAvmjVF9gkS7saTB8Z2vP_sImcev_udeoF7QWo4XNs2oqcm41NU5QCsmTeyqWTEUjCWYULYSXCeOJw6Vj0PrELKlPogC',
    imageAlt:
      'Concealed pressurized CPVC plumbing manifold and brass diverter system',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'emerald-residence',
    title: 'The Emerald Residence',
    category: 'villas',
    categoryLabel: 'Luxury Villa',
    areaSqFt: '4,200 Sq. Ft.',
    completedYear: '2024',
    location: 'Tamil Nadu',
    summary:
      'Turnkey civil development featuring cantilevered balconies, soundproof glass facades, and custom teakwood interior joinery.',
    image: '/src/assets/images/portfolio_emerald_villa_1795876721048.jpg',
    imageAlt:
      'Grand two-storey contemporary luxury villa with cantilevered upper terrace and warm teakwood soffits',
    structuralSystem: 'Earthquake-Resistant RCC Frame (Fe550D Steel)',
    duration: '14 Months Turnkey',
    specifications: [
      'Cantilevered 14-ft upper balcony with laminated toughened glass balustrades',
      'Burmese teakwood main entrance portal & concealed fluted timber ceiling soffits',
      '10,000-litre rainwater harvesting recharge pit & dual solar water loop',
      'Integrated perimeter CCTV & biometric gate automation',
    ],
  },
  {
    id: 'ananya-crest',
    title: 'Ananya Crest Enclave',
    category: 'residential',
    categoryLabel: 'Multi-Family Residential',
    areaSqFt: '6,800 Sq. Ft.',
    completedYear: '2023',
    location: 'Metro Suburb',
    summary:
      'Structural RCC engineering, automated dual-water sump setup, and acoustic false ceiling architecture throughout all 4 duplex apartments.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0COfPMH1Wd5nSnHO_48B17WutYuSeT3xkHqE0zVTlJPYcgAz6f_tGpnCyYRWRzEPW68yCHCZc4E7uMNoqMhBLs8DOjVDTWmMswYCgBHLhFqnh6W-HRSGXblAFHskYuIHVcmg_wBuaTQxxg0uD58AFWI0tAPKu7eSmrMSEt1v6ufiHkUVyyhpcxd1JFcO6fpURtGwlhuhl54CHevTW9TMo5H9tlR5qKLfYVPqtCaP7',
    imageAlt:
      'Modern three-storey independent residential apartment building with stone facade and rooftop terrace garden',
    structuralSystem: 'Stilt + 3 Storey RCC Framed Structure',
    duration: '16 Months Turnkey',
    specifications: [
      '4 independent duplex residences with dedicated stilt parking bays',
      'Elastomeric terrace waterproofing & shaded rooftop garden deck',
      'Saint-Gobain acoustic gypsum ceilings with recessed profile lighting',
      'Automated overhead tank level controllers & dual-sump filtration',
    ],
  },
  {
    id: 'mayfair-penthouse',
    title: 'The Mayfair Penthouse Interiors',
    category: 'interior',
    categoryLabel: 'Interior Mastery',
    areaSqFt: '2,100 Sq. Ft.',
    completedYear: '2024',
    location: 'Prime Enclave',
    summary:
      'Showcasing 30+ years of carpentry heritage: custom curved fluted panels, hydraulic pantry units, and Italian marble dining island.',
    image: '/src/assets/images/portfolio_mayfair_interiors_1795876719941.jpg',
    imageAlt:
      'Bespoke luxury modular kitchen and dining space with bookmatched marble island and bronze cabinetry',
    structuralSystem: 'Bespoke Interior Fitout & Architectural Joinery',
    duration: '5 Months Execution',
    specifications: [
      'Bookmatched Italian marble waterfall island with concealed brass toe-kick lighting',
      'Termite-treated BWR marine plywood wardrobes with PU-finished fluted walnut',
      'Soft-close hydraulic pantry pull-outs & integrated appliance tall units',
      'Venetian plaster feature walls paired with warm 3000K linear cove fixtures',
    ],
  },
  {
    id: 'vanguard-plaza',
    title: 'Vanguard Commercial Plaza',
    category: 'commercial',
    categoryLabel: 'Commercial Hub',
    areaSqFt: '9,500 Sq. Ft.',
    completedYear: '2022',
    location: 'Highway Corridor',
    summary:
      'Heavy-load commercial floor plates, dedicated transformer yard, automated fire suppression, and durable industrial tile finishes.',
    image: '/src/assets/images/portfolio_vanguard_plaza_1795876720044.jpg',
    imageAlt:
      'Contemporary commercial showroom and office building with structural glass curtain wall and bronze louvers',
    structuralSystem: 'Long-Span High-Load Commercial RCC Grid',
    duration: '18 Months Turnkey',
    specifications: [
      'Double-glazed structural curtain wall with anodized bronze solar louvers',
      'Dedicated 3-phase transformer yard & high-capacity DG backup synchronization',
      'Fire hydrant riser system, smoke detection loops, and clear emergency egress',
      'Heavy-duty vitrified commercial flooring rated for high footfall showrooms',
    ],
  },
  {
    id: 'courtyard-sanctum',
    title: 'The Courtyard Sanctum',
    category: 'villas',
    categoryLabel: 'Luxury Villa',
    areaSqFt: '3,600 Sq. Ft.',
    completedYear: '2023',
    location: 'Green Acres',
    summary:
      'Traditional internal courtyard styling fused with contemporary earthquake-resistant columns and high-efficiency water management.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCI43MuSn3M3C8CtjC-B-uvkTTR_D6TSuKle0PXokhP4UR0I-2Q93Bar4pgV5D34-uy3DtJESWinkMS-Tk870-NhuxBiW-wgyekpclCGNCETi6WmsZOO2lYR1N1rVkuNtdOdPBe6DHcQxWdKJ8ut2PUnLTPYrnQ_9xRLW4AmUl2p0sd-3KdrCropMljK1rjjPn8BL9dt_YIiWDhCX-iLa1REU-quTFJpe2jyyFVfmTH',
    imageAlt:
      'Luxury tropical modern villa with internal courtyard, warm wooden eaves, and textured stone walls',
    structuralSystem: 'Vastu-Aligned Courtyard RCC & Stone Masonry',
    duration: '13 Months Turnkey',
    specifications: [
      'Central sky-lit mutram courtyard encouraging natural stack ventilation',
      'Athangudi & natural sandstone courtyard paving with concealed drainage',
      'Custom teakwood pillars, brass hardware, and louvered cross-breeze windows',
      'Solar thermal pre-heating loop and greywater garden irrigation system',
    ],
  },
  {
    id: 'sovereign-twin-homes',
    title: 'Sovereign Twin Homes',
    category: 'residential',
    categoryLabel: 'Duplex Residences',
    areaSqFt: '5,200 Sq. Ft.',
    completedYear: '2021',
    location: 'East Boulevard',
    summary:
      'Double-foundation independent structures with shared architectural harmony, premium exterior emulsion, and integrated solar water feeds.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDvgKAES496tio6MiE969P6tARHvhtvYIkQWp8jtZTP0z-kkScjwVFHvsvNq98uOgrwneilLTNhLJI_yxae-Pt9kYDyJQGicENHM9XFKcmnbLbgo_kknCIq6FG1H_deNUW4dsnmvjXagmn2sqK_QEYU9C_5XkMwQsKwNAUp5KMgalOR1Q6lUqAJCNaVUnCQJS9Jk9ElBxquaIH1RJ4GSW9UkPKImuLgMYpIin9T__0i',
    imageAlt:
      'Modern twin duplex homes with warm brick accents, black metal pergola, and architectural driveway pavers',
    structuralSystem: 'Isolated Footing Dual-Duplex RCC Structure',
    duration: '15 Months Turnkey',
    specifications: [
      'Independent structural isolation joints ensuring acoustic privacy between units',
      'Weather-shield exterior textured finishes with exposed wire-cut brick accents',
      'Interlocking paver driveways & recessed architectural boundary lighting',
      'Complete turnkey handover including wardrobes and modular kitchens',
    ],
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Proven Project Experience',
    description:
      'Over 20 complete buildings successfully constructed and handed over since 2019. Our track record spans single-floor bungalows to multi-storey complexes.',
    icon: 'building',
  },
  {
    title: '30+ Years Interior Pedigree',
    description:
      'Unlike pure civil contractors who subcontract interiors, our company heritage includes three decades of bespoke woodworking, modular cabinetry, and architectural joinery.',
    icon: 'armchair',
  },
  {
    title: 'Transparent Starting Price',
    description:
      'Clear, honest baseline rates starting at ₹2,599/sq.ft with explicit material grade specifications upfront. No concealed escalation charges.',
    icon: 'receipt',
  },
  {
    title: 'Complete Property Solutions',
    description:
      'All 9 key trades—civil, interiors, false ceiling, woodcraft, electrical, plumbing, painting, security, and maintenance—coordinated seamlessly by one master team.',
    icon: 'layers',
  },
  {
    title: 'Timely Project Delivery',
    description:
      'Disciplined milestone schedules and weekly client photo reporting keep our construction phases strictly on time, eliminating rental and handover delays.',
    icon: 'calendar',
  },
  {
    title: 'Quality Workmanship',
    description:
      'Rigorous concrete cube testing, calibrated curing schedules, and dedicated senior supervisors stationed on site at every critical pour.',
    icon: 'award',
  },
] as const;

/** Starting turnkey construction rate (₹ per sq.ft). Single source of truth for the pricing section and estimator. */
export const STARTING_RATE_PER_SQFT = 2599;

export const EXECUTION_GRADES: ExecutionGrade[] = [
  {
    id: 'essential',
    label: 'Essential',
    rate: STARTING_RATE_PER_SQFT,
    summary:
      'Includes structure, standard branded fixtures, MEP lines & site supervision. Excludes interior woodworking and custom marble upgrades.',
    specs: ['Fe550D ISI Steel & 53-Grade Cement', 'Standard Vitrified Tile Flooring', 'Concealed FR Wiring & CPVC Piping'],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Consultation',
    description:
      'We listen to your spatial vision, budget preferences, plot location, and family lifestyle needs, establishing project parameters and alignment.',
    deliverable: 'Project Brief & Site Assessment',
    icon: 'message',
  },
  {
    step: '02',
    title: 'Planning & Discussion',
    description:
      'Preparation of 2D/3D architectural floor plans, structural engineering calculations, Vastu alignment, municipal approvals, and itemized BOQ costing.',
    deliverable: 'Approved Blueprints & Fixed Agreement',
    icon: 'compass',
  },
  {
    step: '03',
    title: 'Project Execution',
    description:
      'Ground excavation, foundation laying, RCC column framing, brickwork, roof slab casting, and MEP infrastructure executed with verified grade materials.',
    deliverable: 'On-Site Construction & Structural Framework',
    icon: 'hard-hat',
  },
  {
    step: '04',
    title: 'Progress & Updates',
    description:
      'Continuous weekly photographic progress dispatches, milestone audits, and client approvals before moving to plastering, flooring, and interior fitouts.',
    deliverable: 'Weekly Milestone Reports & Transparency',
    icon: 'camera',
  },
  {
    step: '05',
    title: 'Final Inspection',
    description:
      'Extensive 150-point checklist: pressure testing plumbing lines, phase-checking electrical distribution, joinery alignment, and touch-up detailing.',
    deliverable: 'Snag-Free Inspection Certificate',
    icon: 'clipboard',
  },
  {
    step: '06',
    title: 'Project Handover',
    description:
      'Formal key handover ceremony along with complete as-built CAD drawings, warranty dossiers for all fittings, and ongoing post-handover support.',
    deliverable: 'Key Handover & As-Built Warranty Pack',
    icon: 'key',
  },
] as const;

export const TESTIMONIALS = [
  {
    id: 'karthikeyan',
    quote:
      'AV Murugan Constructions handled our two-storey independent villa in Tamil Nadu. The quality of concrete, straight brick lines, and transparency in billing starting at the agreed ₹2,599 rate was exceptional. Delivered right on schedule.',
    name: 'Karthikeyan R.',
    context: 'Villa Owner · 2,800 Sq. Ft. Project',
    initial: 'K',
  },
  {
    id: 'subramaniam',
    quote:
      'Their 30+ years of interior craftsmanship is evident the moment you inspect the teakwood joinery and modular kitchen finishing. Jagadeesh and Murugan monitored the site every week. True peace of mind.',
    name: 'Subramaniam V.',
    context: 'Residential Duplex · Completed 2023',
    initial: 'S',
  },
  {
    id: 'meenakshi',
    quote:
      'Having all 9 trades—plumbing, electrical, false ceiling, and civil construction—under one master team eliminated all contractor finger-pointing. Professional, courteous, and rock-solid integrity.',
    name: 'Meenakshi Sundaram',
    context: 'Commercial Ground Floor & Residence',
    initial: 'M',
  },
] as const;

/** Business WhatsApp / phone line. Single source of truth: used by the form, the floating button, footer and contact card. */
export const BUSINESS_PHONE_E164 = '919123521465'; // 91 = India country code, then the 10-digit mobile number
export const BUSINESS_PHONE_DISPLAY = '+91 91235 21465';

/** Link that opens WhatsApp (app on phones, WhatsApp Web on desktop) to the business number with optional prefilled text. */
export const buildWhatsAppUrl = (text?: string) =>
  `https://wa.me/${BUSINESS_PHONE_E164}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Office address, one entry per displayed line. Used by the footer and the contact card. */
export const BUSINESS_ADDRESS_LINES = ['No: 20/19, SV Lingam Salai,', 'Vadapalani, Chennai – 600026'] as const;
